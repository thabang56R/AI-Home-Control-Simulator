import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import http from 'http';
import { initSockets, getIO } from './sockets/index.js';
import mongoose from 'mongoose';
import devicesRouter from './routes/devices.js';
import agentRouter from './routes/agent.js';

const app = express();
app.use(express.json());

app.use('/api/devices', devicesRouter);
app.use('/api/agent', agentRouter);
app.get('/api/health', (req,res)=>res.json({ok:true}));

const server = http.createServer(app);
initSockets(server);

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ai-home';

mongoose.connect(MONGO_URI).then(()=> {
  server.listen(PORT, ()=> console.log(`Backend running on ${PORT}`));
}).catch(err=> {
  console.error('Mongo connection error', err);
  process.exit(1);
});
