import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { protect } from '../middleware/auth.middleware.js';
const router = Router();
const registerSchema = z.object({ name: z.string().min(2).max(80), email: z.string().email(), password: z.string().min(8).max(72) });
const signToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
router.post('/register', asyncHandler(async (req, res) => {
  const input = registerSchema.parse(req.body);
  if (await User.findOne({ email: input.email.toLowerCase() })) return res.status(409).json({ success: false, message: 'Email already registered' });
  const count = await User.countDocuments();
  const user = await User.create({ ...input, email: input.email.toLowerCase(), password: await bcrypt.hash(input.password, 12), role: count === 0 ? 'admin' : 'engineer' });
  res.status(201).json({ success: true, token: signToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}));
router.post('/login', asyncHandler(async (req, res) => {
  const input = z.object({ email: z.string().email(), password: z.string().min(1) }).parse(req.body);
  const user = await User.findOne({ email: input.email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(input.password, user.password))) return res.status(401).json({ success: false, message: 'Invalid email or password' });
  res.json({ success: true, token: signToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}));
router.get('/me', protect, (req, res) => res.json({ success: true, user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } }));
export default router;
