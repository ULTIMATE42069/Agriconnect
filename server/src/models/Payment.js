import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  provider: { type: String, enum: ['upi', 'stripe'], required: true },
  providerPaymentId: String,
  amount: Number,
  currency: { type: String, default: 'INR' },
  status: { type: String, enum: ['created', 'processing', 'succeeded', 'failed'], default: 'created' },
  upiId: String
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
