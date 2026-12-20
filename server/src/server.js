import app from './app.js';import {connectDB} from './config/db.js';import {env} from './config/env.js';
try{await connectDB();app.listen(env.PORT,()=>console.log(`ResearchHub API running on http://localhost:${env.PORT}`));}catch(e){console.error('Server startup failed:',e.message);process.exit(1)}
