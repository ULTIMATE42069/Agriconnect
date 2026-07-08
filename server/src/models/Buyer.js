import mongoose from 'mongoose';

const buyerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  businessName: String,
  buyerType: { type: String, enum: ['retailer', 'wholesaler', 'restaurant', 'processor', 'consumer'], default: 'retailer' },
  gstNumber: String,
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Crop' }],
  rating: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Buyer', buyerSchema);
