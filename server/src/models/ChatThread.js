import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  senderRole: { type: String, enum: ['farmer', 'buyer', 'admin'], required: true },
  text: { type: String, required: true },
  type: { type: String, enum: ['message', 'offer', 'counter_offer', 'system'], default: 'message' },
  offer: {
    pricePerUnit: Number,
    quantity: Number,
    unit: String,
    expiresAt: Date,
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' }
  },
  readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

const chatThreadSchema = new mongoose.Schema({
  crop: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop', required: true },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['open', 'negotiating', 'accepted', 'closed'], default: 'open' },
  lastMessage: String,
  messages: [messageSchema]
}, { timestamps: true });

chatThreadSchema.index({ crop: 1, farmer: 1, buyer: 1 }, { unique: true });

export default mongoose.model('ChatThread', chatThreadSchema);
