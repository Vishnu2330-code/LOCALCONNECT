import mongoose from 'mongoose';

/**
 * SlotReservation provides atomic temporary reservation of appointment slots
 * to prevent double-booking collisions (e.g. 2 customers selecting identical slot).
 */
const slotReservationSchema = new mongoose.Schema(
  {
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bookingDate: { type: String, required: true }, // 'YYYY-MM-DD'
    startTime: { type: String, required: true }, // '10:00'
    endTime: { type: String, required: true }, // '11:30'
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['reserved', 'confirmed', 'released'],
      default: 'reserved',
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // Automatic TTL cleanup after expiration
    },
  },
  { timestamps: true }
);

// Unique compound index: prevent double-booking same provider + date + startTime
slotReservationSchema.index(
  { providerId: 1, bookingDate: 1, startTime: 1 },
  {
    unique: true,
    partialFilterExpression: { status: { $in: ['reserved', 'confirmed'] } },
  }
);

export const SlotReservation = mongoose.model('SlotReservation', slotReservationSchema);
export default SlotReservation;
