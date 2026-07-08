import express from 'express';
import Stripe from 'stripe';
import Payment from '../models/Payment.js';
import Order from '../models/Order.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock');

router.post('/upi', requireAuth, async (req, res) => {
  const order = await Order.findById(req.body.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const payment = await Payment.create({ order: order._id, provider: 'upi', upiId: req.body.upiId, amount: order.amount, status: 'processing' });
  res.status(201).json({ payment, qrPayload: `upi://pay?pa=${req.body.upiId}&am=${order.amount}&cu=INR` });
});

router.post('/stripe-intent', requireAuth, async (req, res) => {
  const order = await Order.findById(req.body.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.json({ clientSecret: 'mock_client_secret', message: 'Set STRIPE_SECRET_KEY for real Stripe payments' });
  }
  const intent = await stripe.paymentIntents.create({ amount: Math.round(order.amount * 100), currency: 'inr', metadata: { orderId: String(order._id) } });
  await Payment.create({ order: order._id, provider: 'stripe', providerPaymentId: intent.id, amount: order.amount });
  res.json({ clientSecret: intent.client_secret });
});

export default router;
