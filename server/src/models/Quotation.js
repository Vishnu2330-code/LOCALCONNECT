import mongoose from 'mongoose';

const quotationSchema = new mongoose.Schema(
  {
    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    laborPaise: { type: Number, default: 0 },
    materialsPaise: { type: Number, default: 0 },
    totalPaise: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
    decisionAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export const Quotation = mongoose.model('Quotation', quotationSchema);
export default Quotation;
