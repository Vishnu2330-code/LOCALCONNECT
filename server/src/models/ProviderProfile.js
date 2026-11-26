import mongoose from 'mongoose';

const providerProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    businessName: { type: String, required: true, trim: true },
    bio: { type: String, default: '' },
    category: { type: String, required: true }, // slug e.g. electrician
    experienceYears: { type: Number, default: 1 },
    city: { type: String, default: 'Madurai' },
    serviceRadiusKm: { type: Number, default: 15 },
    // 2dsphere GeoJSON location [longitude, latitude]
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
        default: [78.1198, 9.9252], // Center of Madurai
      },
    },
    ratingAvg: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
    verificationStatus: {
      type: String,
      enum: ['draft', 'submitted', 'under_review', 'approved', 'rejected', 'suspended'],
      default: 'draft',
    },
    rejectionReason: { type: String, default: null },
    isAvailable: { type: Boolean, default: true },
    workingHours: {
      start: { type: String, default: '09:00' },
      end: { type: String, default: '19:00' },
      slotDurationMinutes: { type: Number, default: 90 },
      daysOfWeek: { type: [Number], default: [1, 2, 3, 4, 5, 6, 0] }, // 0=Sunday
    },
    verificationDocuments: [
      {
        docType: { type: String }, // 'aadhar', 'trade_license', 'pan'
        docUrl: { type: String },
        verified: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

providerProfileSchema.index({ location: '2dsphere' });
providerProfileSchema.index({ category: 1, verificationStatus: 1 });

export const ProviderProfile = mongoose.model('ProviderProfile', providerProfileSchema);
export default ProviderProfile;
