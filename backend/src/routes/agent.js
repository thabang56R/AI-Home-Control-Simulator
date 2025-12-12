import express from 'express';
import { Queue } from 'bullmq';
import IORedis from 'ioredis';
const router = express.Router();

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');
const queue = new Queue('agent-tasks', { connection });

router.post('/command', async (req,res)=>{
  // { text }
  const { text } = req.body;
  if(!text) return res.status(400).send('text required');
  const job = await queue.add('nl-command', { text });
  res.json({ ok: true, jobId: job.id });
});

export default router;
