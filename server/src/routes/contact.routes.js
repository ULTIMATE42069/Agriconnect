import express from 'express';
import mongoose from 'mongoose';
import ContactInquiry from '../models/ContactInquiry.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, contact, role, category, language, urgency, message } = req.body;
  if (!name || !contact || !message) {
    return res.status(400).json({ message: 'Name, contact, and message are required' });
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(202).json({
      message: 'Inquiry captured in demo mode. Connect MongoDB to persist contact requests.',
      inquiry: { name, contact, role, category, language, urgency, message, status: 'new', source: 'website-demo' }
    });
  }

  const inquiry = await ContactInquiry.create({ name, contact, role, category, language, urgency, message });
  res.status(201).json({ message: 'Inquiry submitted', inquiry });
});

router.get('/', requireAuth, requireRole('admin'), async (_req, res) => {
  const inquiries = await ContactInquiry.find().sort({ createdAt: -1 });
  res.json(inquiries);
});

router.patch('/:id', requireAuth, requireRole('admin'), async (req, res) => {
  const inquiry = await ContactInquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(inquiry);
});

export default router;
