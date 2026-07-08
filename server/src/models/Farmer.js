import mongoose from 'mongoose';

const farmerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  farmName: String,
  landSizeAcres: Number,
  cropsGrown: [String],
  certifications: [String],
  bankUpiId: String,
  rating: { type: Number, default: 0 },
  verification: {
    status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
    trustScore: { type: Number, default: 60 },
    checks: {
      mobileOtp: { type: Boolean, default: false },
      farmLocation: { type: Boolean, default: false },
      bankUpi: { type: Boolean, default: false },
      documents: { type: Boolean, default: false },
      qualityHistory: { type: Boolean, default: false }
    },
    documents: [{
      name: String,
      url: String,
      status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
    }],
    verifiedAt: Date,
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: String
  }
}, { timestamps: true });

export default mongoose.model('Farmer', farmerSchema);
