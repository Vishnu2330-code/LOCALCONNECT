import mongoose from 'mongoose';

const ledgerEntrySchema = new mongoose.Schema(
  {
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
    type: {
      type: String,
      enum: ['credit', 'debit', 'payout_settlement'],
      default: 'credit',
    },
    grossPaise: { type: Number, required: true },
    platformFeePaise: { type: Number, required: true },
    providerNetPaise: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'available_for_settlement', 'settled'],
      default: 'available_for_settlement',
    },
    settlementBatchId: { type: String, default: null },
    settledAt: { type: Date, default: null },
  },
  { timestamps: true }
);

ledgerEntrySchema.index({ providerId: 1, createdAt: -1 });

export const LedgerEntry = mongoose.model('LedgerEntry', ledgerEntrySchema);
export default LedgerEntry;
