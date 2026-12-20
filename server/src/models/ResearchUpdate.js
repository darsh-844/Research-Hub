import mongoose from 'mongoose';
const schema=new mongoose.Schema({project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true},student:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},accomplishments:{type:String,required:true},learnings:{type:String,required:true},challenges:{type:String,required:true},nextSteps:{type:String,required:true},status:{type:String,enum:['SUBMITTED','REVIEWED'],default:'SUBMITTED'}},{timestamps:true});
export default mongoose.model('ResearchUpdate',schema);
