import {Router} from 'express';import mongoose from 'mongoose';
const r=Router();r.get('/',(req,res)=>res.json({success:true,message:'ResearchHub API is running',data:{database:mongoose.connection.readyState===1?'connected':'disconnected'}}));export default r;
