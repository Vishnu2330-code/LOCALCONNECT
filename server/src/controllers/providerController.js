import mongoose from 'mongoose';
import { ProviderProfile } from '../models/ProviderProfile.js';
import { User } from '../models/User.js';
import { Booking } from '../models/Booking.js';
import { LedgerEntry } from '../models/LedgerEntry.js';
import { Service } from '../models/Service.js';
import { getProviderDailySlots } from '../services/availabilityService.js';

export const getProviders = async (req, res, next) => {
  try {
    const { category, city = 'Madurai', verifiedOnly = 'true' } = req.query;

    const filter = { city };
    if (category) filter.category = category;
    if (verifiedOnly === 'true') filter.verificationStatus = 'approved';

    const providers = await ProviderProfile.find(filter)
      .populate('userId', 'fullName avatarUrl phone email')
      .lean();

    res.json({
      success: true,
      data: providers,
    });
  } catch (error) {
    next(error);
  }
};

export const getNearbyProviders = async (req, res, next) => {
  try {
    const { lng, lat, radiusKm = 15, category } = req.query;

    if (!lng || !lat) {
      return res.status(400).json({
        success: false,
        message: 'Longitude (lng) and Latitude (lat) are required for location discovery',
      });
    }

    const radiusMeters = Number(radiusKm) * 1000;
    const filter = {
      verificationStatus: 'approved',
      location: {
        $nearSphere: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: radiusMeters,
        },
      },
    };

    if (category) filter.category = category;

    const nearby = await ProviderProfile.find(filter)
      .populate('userId', 'fullName avatarUrl')
      .lean();

    res.json({
      success: true,
      data: nearby,
    });
  } catch (error) {
    next(error);
  }
};

export const getProviderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let profile = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      profile = await ProviderProfile.findById(id)
        .populate('userId', 'fullName avatarUrl phone email')
        .lean();

      if (!profile) {
        profile = await ProviderProfile.findOne({ userId: id })
          .populate('userId', 'fullName avatarUrl phone email')
          .lean();
      }
    }

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Provider not found' });
    }

    const services = await Service.find({ providerId: profile.userId._id, isActive: true });

    res.json({
      success: true,
      data: {
        ...profile,
        services,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ success: false, message: 'Query param date (YYYY-MM-DD) is required' });
    }

    // `id` can be profileId or userId
    let providerUserId = id;
    const profile = await ProviderProfile.findById(id);
    if (profile) {
      providerUserId = profile.userId;
    }

    const slots = await getProviderDailySlots(providerUserId, date);

    res.json({
      success: true,
      data: {
        date,
        slots,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getProviderDashboard = async (req, res, next) => {
  try {
    const providerId = req.user._id;

    const todayDate = new Date().toISOString().split('T')[0];

    const [todayBookings, pendingRequests, activeBookings, allBookings, ledger] = await Promise.all([
      Booking.find({ providerId, scheduledDate: todayDate }).populate('customerId', 'fullName phone'),
      Booking.find({ providerId, status: 'requested' }).populate('customerId', 'fullName phone'),
      Booking.find({ providerId, status: { $in: ['accepted', 'on_the_way', 'arrived', 'in_progress'] } }).populate('customerId', 'fullName phone'),
      Booking.find({ providerId }).lean(),
      LedgerEntry.find({ providerId }),
    ]);

    const totalGrossRevenuePaise = ledger.reduce((acc, l) => acc + (l.type === 'credit' ? l.grossPaise : 0), 0);
    const totalEarningsPaise = ledger.reduce((acc, l) => acc + (l.type === 'credit' ? l.providerNetPaise : 0), 0);
    const totalPlatformFeePaise = ledger.reduce((acc, l) => acc + (l.type === 'credit' ? l.platformFeePaise : 0), 0);

    const profile = await ProviderProfile.findOne({ userId: providerId });

    res.json({
      success: true,
      data: {
        profile,
        todayBookings,
        pendingRequests,
        activeBookings,
        metrics: {
          totalBookingsCount: allBookings.length,
          completedCount: allBookings.filter((b) => b.status === 'completed').length,
          totalGrossRevenuePaise,
          totalEarningsPaise,
          totalPlatformFeePaise,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const submitVerification = async (req, res, next) => {
  try {
    const { documents } = req.body; // array of { docType, docUrl }
    const profile = await ProviderProfile.findOneAndUpdate(
      { userId: req.user._id },
      {
        verificationDocuments: documents,
        verificationStatus: 'under_review',
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Verification documents submitted successfully for administrative review',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};
