import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  environment: { type: String, enum: ['development', 'staging', 'production'], default: 'production' },
  status: { type: String, enum: ['healthy', 'degraded', 'down'], default: 'healthy' },
  uptime: { type: Number, min: 0, max: 100, default: 99.9 },
  latency: { type: Number, min: 0, default: 120 },
  cpu: { type: Number, min: 0, max: 100, default: 25 },
  memory: { type: Number, min: 0, max: 100, default: 48 }
}, { timestamps: true });
export default mongoose.model('Service', schema);
