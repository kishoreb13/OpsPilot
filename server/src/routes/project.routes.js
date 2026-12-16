import { Router } from 'express';
import { z } from 'zod';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { pagination } from '../utils/pagination.js';
import { writeAudit } from '../middleware/audit.js';
const router = Router(); router.use(protect);
router.get('/', asyncHandler(async (req, res) => {
  const { page, limit, skip } = pagination(req.query);
  const filter = { owner: req.user._id };
  if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' };
  const [items, total] = await Promise.all([Project.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit), Project.countDocuments(filter)]);
  res.json({ success: true, data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
}));
router.post('/', asyncHandler(async (req, res) => {
  const input = z.object({ name: z.string().min(2).max(100), key: z.string().min(2).max(12).regex(/^[a-z0-9-]+$/i), description: z.string().max(500).optional(), environment: z.enum(['development','staging','production']).optional() }).parse(req.body);
  const item = await Project.create({ ...input, owner: req.user._id });
  await writeAudit({ actor: req.user._id, action: 'project.created', entityType: 'Project', entityId: item._id, ip: req.ip });
  res.status(201).json({ success: true, data: item });
}));
router.delete('/:id', asyncHandler(async (req, res) => {
  const item = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!item) return res.status(404).json({ success: false, message: 'Project not found' });
  await writeAudit({ actor: req.user._id, action: 'project.deleted', entityType: 'Project', entityId: item._id, ip: req.ip });
  res.json({ success: true, message: 'Project deleted' });
}));
export default router;
