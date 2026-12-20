import mongoose from 'mongoose';
const schema=new mongoose.Schema({project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true},title:{type:String,required:true},description:String,startDate:Date,endDate:Date,status:{type:String,enum:['NOT_STARTED','IN_PROGRESS','COMPLETED'],default:'NOT_STARTED'}},{timestamps:true});
export default mongoose.model('Milestone',schema);
