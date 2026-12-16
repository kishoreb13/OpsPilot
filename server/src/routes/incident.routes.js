import { Router } from 'express';
import { z } from 'zod';
import Incident from '../models/Incident.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { pagination } from '../utils/pagination.js';
import { writeAudit } from '../middleware/audit.js';
const router = Router(); router.use(protect);
router.get('/', asyncHandler(async (req, res) => {
 const { page, limit, skip } = pagination(req.query);
 const projects = await Project.find({ owner: req.user._id }).select('_id');
 const services = await Service.find({ project: { $in: projects.map(p => p._id) } }).select('_id');
 const filter = { $or: [{ createdBy: req.user._id }, { service: { $in: services.map(s => s._id) } }] };
 if (req.query.status) filter.status = req.query.status;
 const [data,total] = await Promise.all([Incident.find(filter).populate('service','name status').populate('assignee','name email').sort({createdAt:-1}).skip(skip).limit(limit), Incident.countDocuments(filter)]);
 res.json({ success:true, data, pagination:{page,limit,total,pages:Math.ceil(total/limit)} });
}));
router.post('/', asyncHandler(async (req,res)=>{
 const input = z.object({ title:z.string().min(4).max(160), description:z.string().max(2000).optional(), severity:z.enum(['critical','high','medium','low']), service:z.string().optional() }).parse(req.body);
 if (input.service) {
   const service = await Service.findById(input.service);
   const project = service && await Project.findOne({_id:service.project,owner:req.user._id});
   if (!project) return res.status(404).json({success:false,message:'Service not found'});
 }
 const data = await Incident.create({...input,createdBy:req.user._id});
 await writeAudit({actor:req.user._id,action:'incident.created',entityType:'Incident',entityId:data._id,ip:req.ip});
 res.status(201).json({success:true,data});
}));
router.patch('/:id/status', asyncHandler(async(req,res)=>{
 const {status}=z.object({status:z.enum(['open','acknowledged','investigating','resolved'])}).parse(req.body);
 const data=await Incident.findOneAndUpdate({ _id:req.params.id, createdBy:req.user._id },{status,...(status==='resolved'?{resolvedAt:new Date()}:{})},{new:true,runValidators:true});
 if(!data) return res.status(404).json({success:false,message:'Incident not found'});
 await writeAudit({actor:req.user._id,action:'incident.status_changed',entityType:'Incident',entityId:data._id,details:{status},ip:req.ip});
 res.json({success:true,data});
}));
export default router;
