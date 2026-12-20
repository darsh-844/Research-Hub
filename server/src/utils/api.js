export const ok=(res,data,message='OK',status=200)=>res.status(status).json({success:true,message,data});
export const fail=(message,status=400,details)=>{const e=new Error(message);e.status=status;e.details=details;return e};
