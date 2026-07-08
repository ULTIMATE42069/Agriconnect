import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  crop: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop', required: true },
  quantity: { value: Number, unit: String },
  amount: Number,
  status: { type: String, enum: ['placed', 'verified', 'packed', 'in_transit', 'delivered', 'cancelled'], default: 'placed' },
  tracking: [{
    status: String,
    note: String,
    gps: { lat: Number, lng: Number },
    at: { type: Date, default: Date.now }
  }],
  gpsTracking: {
    enabled: { type: Boolean, default: true },
    shipmentId: String,
    driverName: String,
    driverMobile: String,
    vehicleNumber: String,
    current: {
      lat: Number,
      lng: Number,
      address: String,
      speedKmph: Number,
      updatedAt: Date
    },
    pickup: { lat: Number, lng: Number, address: String },
    drop: { lat: Number, lng: Number, address: String },
    progress: { type: Number, default: 0 },
    etaMinutes: Number,
    locationHistory: [{
      lat: Number,
      lng: Number,
      address: String,
      speedKmph: Number,
      at: { type: Date, default: Date.now }
    }]
  },
  traceability: {
    traceId: { type: String, index: true },
    qrPayload: String,
    harvestBatch: String,
    origin: String,
    destination: String,
    route: String,
    qualityGrade: String,
    verifiedFarmer: { type: Boolean, default: false },
    events: [{
      label: String,
      note: String,
      at: { type: Date, default: Date.now }
    }]
  },
  paymentStatus: { type: String, enum: ['pending', 'secured', 'released', 'failed'], default: 'pending' }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
