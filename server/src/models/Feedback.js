import mongoose from 'mongoose';
const schema=new mongoose.Schema({update:{type:mongoose.Schema.Types.ObjectId,ref:'ResearchUpdate',required:true,unique:true},faculty:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},comment:{type:String,required:true}},{timestamps:true});
export default mongoose.model('Feedback',schema);
