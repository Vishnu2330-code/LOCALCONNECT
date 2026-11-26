import { Booking } from '../models/Booking.js';
import { Service } from '../models/Service.js';
import { SlotReservation } from '../models/SlotReservation.js';
import { Quotation } from '../models/Quotation.js';
import { reserveSlotAtomically } from '../services/availabilityService.js';
import { calculateBookingTotal, calculatePlatformCommission, VALID_BOOKING_TRANSITIONS } from '@localconnect/shared';

export const createBooking = async (req, res, next) => {
  try {
    const customerId = req.user._id;
    const {
      serviceId,
      providerId,
      scheduledDate,
      slotStartTime,
      slotEndTime,
      customerAddress,
      customerNotes,
      paymentMethod,
    } = req.body;

    // Verify service exists
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // Atomically reserve slot to prevent race conditions
    let reservation;
    try {
      reservation = await reserveSlotAtomically(
        providerId,
        customerId,
        scheduledDate,
        slotStartTime,
        slotEndTime
      );
    } catch (slotErr) {
      return res.status(409).json({ success: false, message: slotErr.message });
    }

    // Calculate server-authoritative prices in paise
    const pricingCalculations = calculateBookingTotal({
      baseChargePaise: service.basePricePaise,
      visitChargePaise: service.visitChargePaise || 0,
      platformFeePaise: 2900, // ₹29
    });

    const commission = calculatePlatformCommission(pricingCalculations.subtotalPaise, 10);

    const booking = await Booking.create({
      customerId,
      providerId,
      serviceId,
      categorySlug: service.categorySlug,
      scheduledDate,
      slotStartTime,
      slotEndTime,
      customerAddress,
      customerNotes: customerNotes || '',
      pricing: {
        ...pricingCalculations,
        commissionPercentage: commission.commissionPercentage,
        platformRevenuePaise: commission.platformRevenuePaise,
        providerEarningsPaise: commission.providerEarningsPaise,
      },
      paymentMethod: paymentMethod || 'razorpay_upi',
      paymentStatus: 'unpaid',
      status: 'requested',
      statusHistory: [
        {
          status: 'requested',
          updatedBy: customerId,
          notes: 'Booking requested by customer',
        },
      ],
    });

    // Mark reservation as confirmed
    reservation.status = 'confirmed';
    await reservation.save();

    // Emit real-time notification to provider
    if (req.io) {
      req.io.to(`provider:${providerId}`).emit('booking:requested', {
        bookingId: booking._id,
        bookingNumber: booking.bookingNumber,
        scheduledDate,
        slotStartTime,
      });
    }

    res.status(201).json({
      success: true,
      message: 'Booking request placed successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getBookings = async (req, res, next) => {
  try {
    const { status, role = req.user.role } = req.query;

    const filter = {};
    if (role === 'customer') {
      filter.customerId = req.user._id;
    } else if (role === 'provider') {
      filter.providerId = req.user._id;
    }

    if (status) filter.status = status;

    const bookings = await Booking.find(filter)
      .populate('providerId', 'fullName phone avatarUrl')
      .populate('customerId', 'fullName phone avatarUrl')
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

export const getBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id)
      .populate('providerId', 'fullName phone avatarUrl')
      .populate('customerId', 'fullName phone avatarUrl')
      .populate('serviceId')
      .lean();

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Role security check
    const isOwner =
      req.user.role === 'admin' ||
      booking.customerId._id.toString() === req.user._id.toString() ||
      booking.providerId._id.toString() === req.user._id.toString();

    if (!isOwner) {
      return res.status(403).json({ success: false, message: 'Unauthorized access to this booking' });
    }

    const quotations = await Quotation.find({ bookingId: id }).lean();

    res.json({
      success: true,
      data: {
        ...booking,
        quotations,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, reason, startVerificationCode } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Validate state machine transitions
    const allowedNext = VALID_BOOKING_TRANSITIONS[booking.status] || [];
    if (!allowedNext.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid state transition from '${booking.status}' to '${status}'`,
      });
    }

    // When status moves to on_the_way, generate 4-digit start OTP
    if (status === 'on_the_way') {
      booking.startVerificationCode = Math.floor(1000 + Math.random() * 9000).toString();
    }

    // When status moves to in_progress, verify code if provided
    if (status === 'in_progress' && booking.startVerificationCode) {
      if (startVerificationCode && startVerificationCode !== booking.startVerificationCode) {
        return res.status(400).json({
          success: false,
          message: 'Incorrect 4-digit service start verification code provided by customer',
        });
      }
    }

    // When status moves to completed
    if (status === 'completed') {
      booking.completionConfirmedAt = new Date();
    }

    booking.status = status;
    if (reason) booking.cancellationReason = reason;

    booking.statusHistory.push({
      status,
      updatedBy: req.user._id,
      notes: reason || `Booking status updated to ${status}`,
    });

    await booking.save();

    // Release slot reservation if cancelled or rejected
    if (['cancelled', 'rejected'].includes(status)) {
      await SlotReservation.updateOne(
        { providerId: booking.providerId, bookingDate: booking.scheduledDate, startTime: booking.slotStartTime },
        { status: 'released' }
      );
    }

    // Emit live socket event
    if (req.io) {
      req.io.to(`booking:${booking._id}`).emit('booking:status-updated', {
        bookingId: booking._id,
        status,
        updatedAt: new Date(),
      });
    }

    res.json({
      success: true,
      message: `Booking status updated to ${status}`,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};

export const createQuotation = async (req, res, next) => {
  try {
    const { id } = req.params; // bookingId
    const { title, description, laborPaise, materialsPaise } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const totalPaise = Number(laborPaise) + Number(materialsPaise);

    const quotation = await Quotation.create({
      bookingId: id,
      providerId: req.user._id,
      title,
      description,
      laborPaise,
      materialsPaise,
      totalPaise,
    });

    res.status(201).json({
      success: true,
      message: 'Additional quotation submitted for customer approval',
      data: quotation,
    });
  } catch (error) {
    next(error);
  }
};

export const respondQuotation = async (req, res, next) => {
  try {
    const { id } = req.params; // quotationId
    const { action } = req.body; // 'accept' or 'reject'

    const quotation = await Quotation.findById(id);
    if (!quotation) {
      return res.status(404).json({ success: false, message: 'Quotation not found' });
    }

    const booking = await Booking.findById(quotation.bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (action === 'accept') {
      quotation.status = 'accepted';
      quotation.decisionAt = new Date();
      await quotation.save();

      // Recalculate booking total with newly approved additional work
      const newAdditionalPaise = booking.pricing.additionalQuotationsPaise + quotation.totalPaise;
      const updatedPricing = calculateBookingTotal({
        baseChargePaise: booking.pricing.baseChargePaise,
        visitChargePaise: booking.pricing.visitChargePaise,
        additionalQuotationsPaise: newAdditionalPaise,
        discountPaise: booking.pricing.discountPaise,
        platformFeePaise: booking.pricing.platformFeePaise,
      });

      const commission = calculatePlatformCommission(updatedPricing.subtotalPaise, 10);
      booking.pricing = {
        ...updatedPricing,
        commissionPercentage: commission.commissionPercentage,
        platformRevenuePaise: commission.platformRevenuePaise,
        providerEarningsPaise: commission.providerEarningsPaise,
      };

      await booking.save();
    } else {
      quotation.status = 'rejected';
      quotation.decisionAt = new Date();
      await quotation.save();
    }

    res.json({
      success: true,
      message: `Quotation ${action}ed successfully`,
      data: { quotation, booking },
    });
  } catch (error) {
    next(error);
  }
};
