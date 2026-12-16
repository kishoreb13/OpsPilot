import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, default: '' },
  severity: { type: String, enum: ['critical', 'high', 'medium', 'low'], default: 'medium' },
  status: { type: String, enum: ['open', 'acknowledged', 'investigating', 'resolved'], default: 'open' },
  service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' },
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resolvedAt: Date
}, { timestamps: true });
schema.index({ status: 1, severity: 1, createdAt: -1 });
export default mongoose.model('Incident', schema);
