import express from 'express';
import User from '../models/User.js';
import Farmer from '../models/Farmer.js';
import Buyer from '../models/Buyer.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = express.Router();

function createOtp() {
  return process.env.NODE_ENV === 'production' ? String(Math.floor(100000 + Math.random() * 900000)) : '123456';
}

router.post('/register', async (req, res) => {
  const { name, mobile, email, password = 'Password@123', role, profile } = req.body;
  const exists = await User.findOne({ mobile });
  if (exists) return res.status(409).json({ message: 'Mobile number already registered' });

  const otp = createOtp();
  const user = await User.create({
    name,
    mobile,
    email,
    password,
    role,
    profile,
    otp: { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) }
  });

  if (role === 'farmer') {
    await Farmer.create({
      user: user._id,
      farmName: `${name}'s Farm`,
      verification: {
        status: 'pending',
        trustScore: 65,
        checks: { mobileOtp: true }
      }
    });
  }
  if (role === 'buyer') await Buyer.create({ user: user._id, businessName: `${name}'s Business` });

  res.status(201).json({ message: 'Registered. Verify OTP to continue.', demoOtp: otp });
});

router.post('/send-otp', async (req, res) => {
  const user = await User.findOne({ mobile: req.body.mobile });
  if (!user) return res.status(404).json({ message: 'User not found' });
  const otp = createOtp();
  user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
  await user.save();
  res.json({ message: 'OTP sent', demoOtp: otp });
});

router.post('/verify-otp', async (req, res) => {
  const { mobile, otp } = req.body;
  const user = await User.findOne({ mobile });
  if (!user || user.otp?.code !== otp || user.otp.expiresAt < new Date()) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }
  user.isOtpVerified = true;
  user.otp = undefined;
  await user.save();
  res.json({ token: signToken(user), user: sanitize(user) });
});

router.post('/login', async (req, res) => {
  const { mobile, password } = req.body;
  const user = await User.findOne({ mobile });
  if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ token: signToken(user), user: sanitize(user) });
});

router.post('/forgot-password', async (req, res) => {
  const user = await User.findOne({ mobile: req.body.mobile });
  if (!user) return res.status(404).json({ message: 'User not found' });
  const otp = createOtp();
  user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
  await user.save();
  res.json({ message: 'Password reset OTP sent', demoOtp: otp });
});

router.patch('/profile', requireAuth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user.id, { $set: { profile: req.body.profile } }, { new: true });
  res.json({ user: sanitize(user) });
});

function sanitize(user) {
  return { id: user._id, name: user.name, mobile: user.mobile, email: user.email, role: user.role, profile: user.profile };
}

export default router;
