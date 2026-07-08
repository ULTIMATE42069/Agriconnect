import express from 'express';
import Order from '../models/Order.js';
import Crop from '../models/Crop.js';
import Review from '../models/Review.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { $or: [{ buyer: req.user.id }, { farmer: req.user.id }] };
  const orders = await Order.find(filter).populate('buyer farmer crop', 'name mobile name pricePerUnit');
  res.json(orders);
});

router.post('/', requireAuth, async (req, res) => {
  const crop = await Crop.findById(req.body.cropId);
  if (!crop) return res.status(404).json({ message: 'Crop not found' });
  const amount = Number(req.body.quantity?.value || 1) * crop.pricePerUnit;
  const order = await Order.create({
    buyer: req.user.id,
    farmer: crop.farmer,
    crop: crop._id,
    quantity: req.body.quantity,
    amount,
    traceability: buildTraceability(crop, req.user.id),
    gpsTracking: buildGpsTracking(crop),
    tracking: [{ status: 'placed', note: 'Order created and awaiting payment' }]
  });
  res.status(201).json(order);
});

router.get('/:id/traceability', requireAuth, async (req, res) => {
  const order = await Order.findById(req.params.id).populate('buyer farmer crop', 'name mobile profile name harvestDate qualityGrade location');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order.traceability);
});

router.get('/:id/gps', requireAuth, async (req, res) => {
  const order = await Order.findById(req.params.id).select('status gpsTracking tracking');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ status: order.status, gpsTracking: order.gpsTracking, tracking: order.tracking });
});

router.patch('/:id/gps', requireAuth, async (req, res) => {
  const { lat, lng, address, speedKmph = 0, progress, etaMinutes, status = 'in_transit' } = req.body;
  const location = { lat, lng, address, speedKmph, at: new Date() };
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        status,
        'gpsTracking.current': { lat, lng, address, speedKmph, updatedAt: new Date() },
        ...(progress !== undefined && { 'gpsTracking.progress': progress }),
        ...(etaMinutes !== undefined && { 'gpsTracking.etaMinutes': etaMinutes })
      },
      $push: {
        'gpsTracking.locationHistory': location,
        tracking: { status, note: `GPS updated: ${address || `${lat}, ${lng}`}`, gps: { lat, lng } }
      }
    },
    { new: true }
  );
  res.json(order.gpsTracking);
});

router.patch('/:id/status', requireAuth, async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { $set: { status: req.body.status }, $push: { tracking: { status: req.body.status, note: req.body.note, gps: req.body.gps } } },
    { new: true }
  );
  res.json(order);
});

router.post('/:id/reviews', requireAuth, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const reviewee = String(order.buyer) === req.user.id ? order.farmer : order.buyer;
  const review = await Review.create({ order: order._id, reviewer: req.user.id, reviewee, rating: req.body.rating, comment: req.body.comment });
  res.status(201).json(review);
});

function buildTraceability(crop, buyerId) {
  const traceId = `AGC-TR-${String(crop._id).slice(-6).toUpperCase()}-${Date.now().toString().slice(-4)}`;
  const origin = [crop.location?.address, crop.location?.district, crop.location?.state].filter(Boolean).join(', ');
  return {
    traceId,
    qrPayload: `agriconnect://trace/${traceId}`,
    harvestBatch: `${String(crop.name || 'CROP').slice(0, 3).toUpperCase()}-${String(crop._id).slice(-5).toUpperCase()}`,
    origin,
    destination: `Buyer ${buyerId}`,
    route: `${crop.location?.district || 'Farm'} -> Buyer delivery hub`,
    qualityGrade: crop.qualityGrade,
    verifiedFarmer: true,
    events: [
      { label: 'Crop listed', note: 'Farmer uploaded crop listing and quality grade' },
      { label: 'Order placed', note: 'Buyer order linked to traceability QR' }
    ]
  };
}

function buildGpsTracking(crop) {
  const pickup = crop.location?.gps || { lat: 13.4355, lng: 77.7315 };
  return {
    enabled: true,
    shipmentId: `GPS-${Date.now().toString().slice(-6)}`,
    driverName: 'Assigned after packing',
    vehicleNumber: 'Pending',
    pickup: { ...pickup, address: [crop.location?.address, crop.location?.district, crop.location?.state].filter(Boolean).join(', ') },
    drop: { lat: 12.9716, lng: 77.5946, address: 'Buyer delivery hub' },
    current: { ...pickup, address: 'Awaiting pickup', speedKmph: 0, updatedAt: new Date() },
    progress: 0,
    etaMinutes: null,
    locationHistory: [{ ...pickup, address: 'Shipment created at farm pickup point', speedKmph: 0 }]
  };
}

export default router;
