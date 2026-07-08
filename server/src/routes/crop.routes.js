import express from 'express';
import Crop from '../models/Crop.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { recommendPrice } from '../services/ai.service.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { q, type, organic, minPrice, maxPrice, location } = req.query;
  const filter = {};
  if (q) filter.$text = { $search: q };
  if (type) filter.type = type;
  if (organic) filter.isOrganic = organic === 'true';
  if (location) filter['location.district'] = new RegExp(location, 'i');
  if (minPrice || maxPrice) filter.pricePerUnit = { ...(minPrice && { $gte: Number(minPrice) }), ...(maxPrice && { $lte: Number(maxPrice) }) };

  const crops = await Crop.find(filter).populate('farmer', 'name mobile profile').sort({ createdAt: -1 });
  res.json(crops);
});

router.post('/', requireAuth, requireRole('farmer', 'admin'), async (req, res) => {
  const recommendedPrice = recommendPrice(req.body.name, req.body.pricePerUnit, req.body.location?.state);
  const crop = await Crop.create({
    ...req.body,
    farmer: req.user.id,
    ai: { recommendedPrice, demandScore: Math.round(65 + Math.random() * 30) }
  });
  res.status(201).json(crop);
});

router.get('/:id', async (req, res) => {
  const crop = await Crop.findById(req.params.id).populate('farmer', 'name mobile profile');
  if (!crop) return res.status(404).json({ message: 'Crop not found' });
  res.json(crop);
});

router.patch('/:id', requireAuth, async (req, res) => {
  const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(crop);
});

export default router;
