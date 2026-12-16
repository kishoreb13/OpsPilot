import AuditLog from '../models/AuditLog.js';
export async function writeAudit({ actor, action, entityType, entityId, details = {}, ip }) {
  try { await AuditLog.create({ actor, action, entityType, entityId: String(entityId || ''), details, ip }); }
  catch (error) { console.error('Audit write failed:', error.message); }
}
