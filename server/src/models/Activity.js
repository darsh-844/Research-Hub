import mongoose from 'mongoose';
const schema=new mongoose.Schema({project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',required:true},user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},type:{type:String,required:true},message:{type:String,required:true}},{timestamps:true});
schema.index({project:1,createdAt:-1});
export default mongoose.model('Activity',schema);
