import mongoose from 'mongoose';
import Device from './models/Device.js';
import dotenv from 'dotenv';
dotenv.config();

async function seed(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ai-home');
  await Device.deleteMany({});
  await Device.create({ name:'Living Room Light', type:'light', state:{ on: false }});
  await Device.create({ name:'Bedroom AC', type:'ac', state:{ on: false, temp:22 }});
  console.log('Seeded');
  process.exit(0);
}

seed().catch(e=>{ console.error(e); process.exit(1); });
