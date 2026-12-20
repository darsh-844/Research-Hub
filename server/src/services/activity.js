import Activity from '../models/Activity.js';
export const logActivity=(project,user,type,message)=>Activity.create({project,user,type,message});
