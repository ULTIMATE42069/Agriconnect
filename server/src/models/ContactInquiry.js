import mongoose from 'mongoose';

const contactInquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  contact: { type: String, required: true, trim: true },
  role: String,
  category: String,
  language: String,
  urgency: String,
  message: { type: String, required: true, trim: true },
  status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  source: { type: String, default: 'website' }
}, { timestamps: true });

export default mongoose.model('ContactInquiry', contactInquirySchema);
