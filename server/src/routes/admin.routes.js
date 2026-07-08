import express from 'express';
import User from '../models/User.js';
import Crop from '../models/Crop.js';
import Order from '../models/Order.js';
import Payment from '../models/Payment.js';
import Farmer from '../models/Farmer.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth, requireRole('admin'));

router.get('/stats', async (_req, res) => {
  const [users, listings, orders, revenue] = await Promise.all([
    User.countDocuments(),
    Crop.countDocuments(),
    Order.countDocuments(),
    Payment.aggregate([{ $match: { status: 'succeeded' } }, { $group: { _id: null, total: { $sum: '$amount' } } }])
  ]);
  res.json({ users, listings, orders, revenue: revenue[0]?.total || 0, fraudAlerts: mockFraudAlerts() });
});

router.get('/users', async (_req, res) => res.json(await User.find().select('-password')));
router.get('/listings', async (_req, res) => res.json(await Crop.find().populate('farmer', 'name mobile')));
router.get('/orders', async (_req, res) => res.json(await Order.find().populate('buyer farmer crop')));

router.get('/farmer-verifications', async (_req, res) => {
  const farmers = await Farmer.find().populate('user', 'name mobile email profile').sort({ updatedAt: -1 });
  res.json(farmers);
});

router.patch('/farmer-verifications/:farmerId', async (req, res) => {
  const { status = 'verified', notes, checks = {} } = req.body;
  const completedChecks = Object.values(checks).filter(Boolean).length;
  const trustScore = status === 'verified' ? Math.min(100, 70 + completedChecks * 6) : 55;
  const farmer = await Farmer.findByIdAndUpdate(
    req.params.farmerId,
    {
      $set: {
        'verification.status': status,
        'verification.notes': notes,
        'verification.checks': checks,
        'verification.trustScore': trustScore,
        'verification.verifiedAt': status === 'verified' ? new Date() : undefined,
        'verification.reviewedBy': req.user.id
      }
    },
    { new: true }
  ).populate('user', 'name mobile email profile');
  res.json(farmer);
});

function mockFraudAlerts() {
  return [
    { severity: 'high', message: 'Repeated failed payments from new buyer account' },
    { severity: 'medium', message: 'Duplicate crop images across districts' },
    { severity: 'low', message: 'Price 40% below regional average' }
  ];
}

export default router;
