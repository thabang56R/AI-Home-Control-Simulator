import mongoose from 'mongoose';
const DeviceSchema = new mongoose.Schema({
  name: String,
  type: String,
  state: { type: mongoose.Schema.Types.Mixed, default: {} },
  lastUpdated: Date
});
export default mongoose.model('Device', DeviceSchema);
