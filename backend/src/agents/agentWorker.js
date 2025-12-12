import dotenv from 'dotenv';
dotenv.config();
import { Worker, Queue } from 'bullmq';
import IORedis from 'ioredis';
import Device from '../models/Device.js';
import mongoose from 'mongoose';
import { callLLM } from '../services/llmAdapter.js';
import { getIO } from '../sockets/index.js';

const connection = new IORedis(process.env.REDIS_URL || 'redis://redis:6379');

async function start() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/ai-home';
  await mongoose.connect(MONGO_URI);

  const worker = new Worker('agent-tasks', async job => {
    const { text } = job.data;
    console.log('Agent received text:', text);
    const prompt = `Parse the following command and produce JSON with deviceName, action, value: ${text}`;
    const out = await callLLM(prompt);
    let parsed;
    try {
      parsed = JSON.parse(out);
    } catch(e) {
      // try to parse simple strings
      parsed = { deviceName: 'unknown', action: 'noop', value: null };
    }
    if(parsed.action === 'on' || parsed.action === 'off') {
      const device = await Device.findOne({ name: new RegExp(parsed.deviceName, 'i') });
      if(!device) {
        console.log('Device not found for', parsed.deviceName);
        return { ok:false, reason:'device not found' };
      }
      device.state = { ...device.state, on: parsed.value === true || parsed.value === 'true' };
      await device.save();
      getIO()?.emit('device:state', { id: device._id.toString(), state: device.state });
      return { ok:true, device: device.name };
    }
    return { ok:true, parsed };
  }, { connection });

  worker.on('completed', job => console.log('job completed', job.id));
  worker.on('failed', (job, err) => console.error('job failed', job.id, err));
}

start().catch(err=>{ console.error(err); process.exit(1); });
