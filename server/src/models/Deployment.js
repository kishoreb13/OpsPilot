import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  version: { type: String, required: true, trim: true },
  environment: { type: String, enum: ['development', 'staging', 'production'], default: 'staging' },
  status: { type: String, enum: ['queued', 'running', 'success', 'failed', 'rolled_back'], default: 'queued' },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  commit: { type: String, default: '' },
  notes: { type: String, default: '' },
  deployedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  completedAt: Date
}, { timestamps: true });
schema.index({ project:  1, createdAt: -1 });
export default mongoose.model('Deployment', schema);
