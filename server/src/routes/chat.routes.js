import express from 'express';
import ChatThread from '../models/ChatThread.js';
import Crop from '../models/Crop.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { $or: [{ farmer: req.user.id }, { buyer: req.user.id }] };
  const threads = await ChatThread.find(filter)
    .populate('crop', 'name pricePerUnit qualityGrade location')
    .populate('farmer buyer', 'name mobile role')
    .sort({ updatedAt: -1 });
  res.json(threads);
});

router.post('/', requireAuth, async (req, res) => {
  const crop = await Crop.findById(req.body.cropId);
  if (!crop) return res.status(404).json({ message: 'Crop not found' });

  const buyer = req.user.role === 'buyer' ? req.user.id : req.body.buyerId;
  const farmer = crop.farmer;
  const thread = await ChatThread.findOneAndUpdate(
    { crop: crop._id, farmer, buyer },
    {
      $setOnInsert: { crop: crop._id, farmer, buyer },
      $set: { status: 'open', lastMessage: 'Conversation started' }
    },
    { new: true, upsert: true }
  );
  res.status(201).json(thread);
});

router.post('/:threadId/messages', requireAuth, async (req, res) => {
  const { text, type = 'message', offer } = req.body;
  const message = {
    sender: req.user.id,
    senderRole: req.user.role,
    text,
    type,
    offer,
    readBy: [req.user.id]
  };
  const thread = await ChatThread.findByIdAndUpdate(
    req.params.threadId,
    {
      $set: { lastMessage: text, status: type === 'offer' || type === 'counter_offer' ? 'negotiating' : undefined },
      $push: { messages: message }
    },
    { new: true }
  ).populate('crop farmer buyer');
  if (!thread) return res.status(404).json({ message: 'Chat thread not found' });
  res.status(201).json(thread);
});

router.patch('/:threadId/offers/:messageId', requireAuth, async (req, res) => {
  const thread = await ChatThread.findOneAndUpdate(
    { _id: req.params.threadId, 'messages._id': req.params.messageId },
    {
      $set: {
        'messages.$.offer.status': req.body.status,
        status: req.body.status === 'accepted' ? 'accepted' : 'negotiating',
        lastMessage: `Offer ${req.body.status}`
      }
    },
    { new: true }
  );
  if (!thread) return res.status(404).json({ message: 'Offer not found' });
  res.json(thread);
});

router.patch('/:threadId/read', requireAuth, async (req, res) => {
  const thread = await ChatThread.findByIdAndUpdate(
    req.params.threadId,
    { $addToSet: { 'messages.$[].readBy': req.user.id } },
    { new: true }
  );
  res.json(thread);
});

export default router;
