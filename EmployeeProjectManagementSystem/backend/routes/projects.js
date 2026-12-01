import {Router} from 'express';import {Project} from '../models.js';import {protect,allow,asyncRoute} from '../middleware.js';
const r=Router();r.use(protect);
r.get('/',asyncRoute(async(req,res)=>{let f={};if(req.user.role==='Manager'&&req.user.employee)f={$or:[{manager:req.user.employee._id},{team:req.user.employee._id}]};if(req.user.role==='Employee'&&req.user.employee)f={team:req.user.employee._id};res.json({items:await Project.find(f).populate('manager','name').populate('team','name').sort({createdAt:-1})});}));
r.post('/',allow('Admin','Manager'),asyncRoute(async(req,res)=>{if(!req.body.name||!req.body.manager)return res.status(400).json({message:'Project name and manager are required'});const item=await Project.create(req.body);res.status(201).json({item});}));
r.get('/:id',asyncRoute(async(req,res)=>{const item=await Project.findById(req.params.id).populate('manager','name').populate('team','name');if(!item)return res.status(404).json({message:'Not found'});res.json({item});}));
r.put('/:id',allow('Admin','Manager'),asyncRoute(async(req,res)=>{const item=await Project.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Not found'});res.json({item});}));
r.delete('/:id',allow('Admin'),asyncRoute(async(req,res)=>{const item=await Project.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Not found'});res.json({message:'Deleted'});}));
export default r;
