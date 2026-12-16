import { Router } from 'express';
import { z } from 'zod';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { writeAudit } from '../middleware/audit.js';
const router = Router(); router.use(protect);
router.get('/', asyncHandler(async (req, res) => {
 const projects = await Project.find({ owner: req.user._id }).select('_id');
 const data = await Service.find({ project: { $in: projects.map(p => p._id) } }).populate('project', 'name key').sort({ updatedAt: -1 });
 res.json({ success: true, data });
}));
router.post('/', asyncHandler(async (req, res) => {
 const input = z.object({ name: z.string().min(2).max(100), project: z.string(), environment: z.enum(['development','staging','production']).optional() }).parse(req.body);
 const project = await Project.findOne({ _id: input.project, owner: req.user._id });
 if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
 const data = await Service.create({ ...input });
 await writeAudit({ actor: req.user._id, action: 'service.created', entityType: 'Service', entityId: data._id, ip: req.ip });
 res.status(201).json({ success: true, data });
}));
router.patch('/:id/metrics', asyncHandler(async (req, res) => {
 const input = z.object({ status: z.enum(['healthy','degraded','down']), uptime: z.number().min(0).max(100), latency: z.number().min(0), cpu: z.number().min(0).max(100), memory: z.number().min(0).max(100) }).parse(req.body);
 const service = await Service.findById(req.params.id);
 if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
 const project = await Project.findOne({ _id: service.project, owner: req.user._id });
 if (!project) return res.status(403).json({ success: false, message: 'Not authorized' });
 Object.assign(service, input); await service.save();
 res.json({ success: true, data: service });
}));
export default router;
