import mongoose from 'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true,trim:true},description:{type:String,required:true},researchArea:{type:String,required:true},supervisor:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},members:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],startDate:Date,endDate:Date,status:{type:String,enum:['PLANNING','ACTIVE','ON_HOLD','COMPLETED','ARCHIVED'],default:'PLANNING'}},{timestamps:true});
export default mongoose.model('Project',schema);
