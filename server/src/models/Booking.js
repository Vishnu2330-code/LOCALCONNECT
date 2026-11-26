import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    bookingNumber: {
      type: String,
      required: true,
      unique: true,
      default: () => `LC-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    categorySlug: { type: String, required: true },

    scheduledDate: { type: String, required: true }, // YYYY-MM-DD
    slotStartTime: { type: String, required: true }, // HH:mm
    slotEndTime: { type: String, required: true }, // HH:mm

    status: {
      type: String,
      enum: [
        'requested',
        'accepted',
        'on_the_way',
        'arrived',
        'in_progress',
        'awaiting_confirmation',
        'completed',
        'rejected',
        'expired',
        'cancelled',
      ],
      default: 'requested',
    },

    customerAddress: {
      title: { type: String, default: 'Service Location' },
      addressLine1: { type: String, required: true },
      addressLine2: { type: String, default: '' },
      landmark: { type: String, default: '' },
      locality: { type: String, required: true },
      city: { type: String, default: 'Madurai' },
      pincode: { type: String, required: true },
      coordinates: { type: [Number], required: true }, // [lng, lat]
    },

    pricing: {
      baseChargePaise: { type: Number, required: true },
      visitChargePaise: { type: Number, default: 0 },
      additionalQuotationsPaise: { type: Number, default: 0 },
      discountPaise: { type: Number, default: 0 },
      platformFeePaise: { type: Number, default: 2900 },
      totalAmountPaise: { type: Number, required: true },
      commissionPercentage: { type: Number, default: 10 },
      platformRevenuePaise: { type: Number, default: 0 },
      providerEarningsPaise: { type: Number, default: 0 },
    },

    paymentStatus: {
      type: String,
      enum: ['unpaid', 'pending', 'authorized', 'paid', 'failed', 'partially_refunded', 'refunded'],
      default: 'unpaid',
    },
    paymentMethod: {
      type: String,
      enum: ['razorpay_upi', 'razorpay_card', 'razorpay_netbanking', 'cash_after_service'],
      default: 'razorpay_upi',
    },

    customerNotes: { type: String, default: '' },
    startVerificationCode: { type: String, default: null }, // 4-digit code generated when on_the_way / arrived
    completionConfirmedAt: { type: Date, default: null },
    cancellationReason: { type: String, default: null },

    statusHistory: [
      {
        status: { type: String, required: true },
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        timestamp: { type: Date, default: Date.now },
        notes: { type: String, default: '' },
      },
    ],
  },
  { timestamps: true }
);

bookingSchema.index({ customerId: 1, scheduledDate: -1 });
bookingSchema.index({ providerId: 1, scheduledDate: -1 });
bookingSchema.index({ status: 1 });

export const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
