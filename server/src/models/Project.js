import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  key: { type: String, required: true, uppercase: true, trim: true },
  description: { type: String, default: '' },
  environment: { type: String, enum: ['development', 'staging', 'production'], default: 'development' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
schema.index({ owner: 1, key: 1 }, { unique: true });
export default mongoose.model('Project', schema);
