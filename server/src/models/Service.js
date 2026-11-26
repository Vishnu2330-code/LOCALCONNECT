import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    categorySlug: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    nameTa: { type: String, default: '' },
    description: { type: String, default: '' },
    descriptionTa: { type: String, default: '' },
    pricingType: {
      type: String,
      enum: ['fixed', 'starting', 'hourly', 'inspection'],
      default: 'fixed',
    },
    basePricePaise: { type: Number, required: true, min: 0 }, // e.g. 29900 = ₹299
    visitChargePaise: { type: Number, default: 9900 }, // e.g. 9900 = ₹99
    estimatedDurationMinutes: { type: Number, default: 60 },
    included: { type: [String], default: [] },
    excluded: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

serviceSchema.index({ providerId: 1, categorySlug: 1 });

export const Service = mongoose.model('Service', serviceSchema);
export default Service;
