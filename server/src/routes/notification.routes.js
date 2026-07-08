import express from 'express';
import Notification from '../models/Notification.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const notifications = await Notification.find({ $or: [{ user: req.user.id }, { user: null }] }).sort({ createdAt: -1 });
  res.json(notifications);
});

router.post('/', requireAuth, async (req, res) => {
  const notification = await Notification.create({ ...req.body, user: req.body.user || req.user.id });
  res.status(201).json(notification);
});

router.patch('/:id/read', requireAuth, async (req, res) => {
  const notification = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
  res.json(notification);
});

export default router;
