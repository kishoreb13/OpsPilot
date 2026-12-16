import { Router } from 'express';
import { z } from 'zod';
import Deployment from '../models/Deployment.js';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { writeAudit } from '../middleware/audit.js';
const router=Router(); router.use(protect);
router.get('/',asyncHandler(async(req,res)=>{
 const projects=await Project.find({owner:req.user._id}).select('_id');
 const data=await Deployment.find({project:{$in:projects.map(p=>p._id)}}).populate('project','name key').populate('deployedBy','name').sort({createdAt:-1}).limit(100);
 res.json({success:true,data});
}));
router.post('/',asyncHandler(async(req,res)=>{
 const input=z.object({version:z.string().min(1).max(40),environment:z.enum(['development','staging','production']),project:z.string(),commit:z.string().max(50).optional(),notes:z.string().max(500).optional()}).parse(req.body);
 const project=await Project.findOne({_id:input.project,owner:req.user._id});
 if(!project)return res.status(404).json({success:false,message:'Project not found'});
 const data=await Deployment.create({...input,deployedBy:req.user._id,status:'success',completedAt:new Date()});
 await writeAudit({actor:req.user._id,action:'deployment.created',entityType:'Deployment',entityId:data._id,ip:req.ip});
 res.status(201).json({success:true,data});
}));
export default router;
