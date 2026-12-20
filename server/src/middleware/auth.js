import jwt from 'jsonwebtoken';
import {env} from '../config/env.js';
import User from '../models/User.js';
export async function protect(req,res,next){try{const h=req.headers.authorization;if(!h?.startsWith('Bearer '))return res.status(401).json({success:false,message:'Authentication required'});const token=h.slice(7);const p=jwt.verify(token,env.JWT_SECRET);const user=await User.findById(p.id).select('-password');if(!user)return res.status(401).json({success:false,message:'User no longer exists'});req.user=user;next();}catch(e){return res.status(401).json({success:false,message:'Invalid or expired token'});}}
export const roles=(...allowed)=>(req,res,next)=>allowed.includes(req.user.role)?next():res.status(403).json({success:false,message:'Forbidden'});
