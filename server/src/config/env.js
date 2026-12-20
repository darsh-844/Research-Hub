import dotenv from 'dotenv';
dotenv.config();
export const env={PORT:Number(process.env.PORT||5001),MONGO_URI:process.env.MONGO_URI||'mongodb://127.0.0.1:27017/researchhub',JWT_SECRET:process.env.JWT_SECRET||'dev-only-change-me',JWT_EXPIRES_IN:process.env.JWT_EXPIRES_IN||'7d',CLIENT_URL:process.env.CLIENT_URL||'http://localhost:5173',NODE_ENV:process.env.NODE_ENV||'development'};
