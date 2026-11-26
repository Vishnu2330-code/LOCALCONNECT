import { User } from '../models/User.js';
import { ProviderProfile } from '../models/ProviderProfile.js';
import { Booking } from '../models/Booking.js';
import { Payment } from '../models/Payment.js';
import { LedgerEntry } from '../models/LedgerEntry.js';
import { Dispute } from '../models/Dispute.js';
import { AdminAuditLog } from '../models/AdminAuditLog.js';

export const getAdminAnalytics = async (req, res, next) => {
  try {
    const [
      totalCustomers,
      totalProviders,
      verifiedProviders,
      pendingVerifications,
      allBookings,
      allPayments,
      ledgerEntries,
      openDisputes,
    ] = await Promise.all([
      User.countDocuments({ role: 'customer' }),
      User.countDocuments({ role: 'provider' }),
      ProviderProfile.countDocuments({ verificationStatus: 'approved' }),
      ProviderProfile.countDocuments({ verificationStatus: { $in: ['submitted', 'under_review'] } }),
      Booking.find().select('status pricing createdAt').lean(),
      Payment.find({ status: 'paid' }).select('amountPaise').lean(),
      LedgerEntry.find().lean(),
      Dispute.countDocuments({ status: 'open' }),
    ]);

    const grossBookingValuePaise = allPayments.reduce((acc, p) => acc + p.amountPaise, 0);
    const platformCommissionPaise = ledgerEntries.reduce((acc, l) => acc + l.platformFeePaise, 0);
    const pendingSettlementPaise = ledgerEntries
      .filter((l) => l.status === 'available_for_settlement')
      .reduce((acc, l) => acc + l.providerNetPaise, 0);

    const bookingStatusCounts = allBookings.reduce((acc, b) => {
      acc[b.status] = (acc[b.status] || 0) + 1;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        totalCustomers,
        totalProviders,
        verifiedProviders,
        pendingVerifications,
        totalBookings: allBookings.length,
        bookingStatusCounts,
        grossBookingValuePaise,
        platformCommissionPaise,
        pendingSettlementPaise,
        openDisputes,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminProviders = async (req, res, next) => {
  try {
    const { status, search } = req.query;

    const filter = {};
    if (status) filter.verificationStatus = status;

    const providers = await ProviderProfile.find(filter)
      .populate('userId', 'fullName email phone isActive')
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      data: providers,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyProvider = async (req, res, next) => {
  try {
    const { id } = req.params; // profileId or userId
    const { action, rejectionReason } = req.body; // 'approve' or 'reject'

    let profile = await ProviderProfile.findById(id);
    if (!profile) {
      profile = await ProviderProfile.findOne({ userId: id });
    }

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Provider profile not found' });
    }

    const previousStatus = profile.verificationStatus;
    const newStatus = action === 'approve' ? 'approved' : 'rejected';

    profile.verificationStatus = newStatus;
    if (action === 'reject') {
      profile.rejectionReason = rejectionReason || 'Verification requirements not satisfied';
    } else {
      profile.rejectionReason = null;
    }
    await profile.save();

    // Log admin audit
    await AdminAuditLog.create({
      adminId: req.user._id,
      action: action === 'approve' ? 'APPROVE_PROVIDER' : 'REJECT_PROVIDER',
      targetType: 'Provider',
      targetId: profile._id.toString(),
      details: {
        previousStatus,
        newStatus,
        providerName: profile.businessName,
        rejectionReason: profile.rejectionReason,
      },
      ipAddress: req.ip,
    });

    res.json({
      success: true,
      message: `Provider verification ${action}d successfully`,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminBookings = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const bookings = await Booking.find(filter)
      .populate('customerId', 'fullName phone email')
      .populate('providerId', 'fullName phone email')
      .populate('serviceId', 'name basePricePaise')
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminAuditLogs = async (req, res, next) => {
  try {
    const logs = await AdminAuditLog.find()
      .populate('adminId', 'fullName email')
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    res.json({
      success: true,
      data: logs,
    });
  } catch (error) {
    next(error);
  }
};
