import express from 'express';
import Device from '../models/Device.js';
import { getIO } from '../sockets/index.js';

const router = express.Router();

router.get('/', async (req,res)=>{
  const devices = await Device.find();
  res.json(devices);
});

router.post('/', async (req,res)=>{
  const device = await Device.create({ ...req.body, lastUpdated: new Date() });
  getIO()?.emit('device:created', device);
  res.status(201).json(device);
});

router.put('/:id/state', async (req,res)=>{
  const { id } = req.params;
  const device = await Device.findById(id);
  if(!device) return res.status(404).send('Not found');
  device.state = req.body.state;
  device.lastUpdated = new Date();
  await device.save();
  getIO()?.emit('device:state', { id: device._id.toString(), state: device.state });
  res.json(device);
});

export default router;
