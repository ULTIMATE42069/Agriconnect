import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  type: String,
  quantity: { value: Number, unit: { type: String, default: 'kg' } },
  pricePerUnit: { type: Number, required: true },
  images: [String],
  harvestDate: Date,
  qualityGrade: { type: String, enum: ['A+', 'A', 'B', 'C'], default: 'A' },
  location: {
    address: String,
    district: String,
    state: String,
    gps: { lat: Number, lng: Number }
  },
  isOrganic: { type: Boolean, default: false },
  availabilityStatus: { type: String, enum: ['live', 'reserved', 'sold'], default: 'live' },
  ai: {
    recommendedPrice: Number,
    demandScore: Number,
    diseaseScan: String
  }
}, { timestamps: true });

cropSchema.index({ name: 'text', type: 'text', 'location.district': 'text' });

export default mongoose.model('Crop', cropSchema);
