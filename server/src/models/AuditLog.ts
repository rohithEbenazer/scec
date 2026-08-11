import { Schema, model, Document } from 'mongoose';
import { AuditLog } from '../../../shared/types';

export interface IAuditLogDocument extends Omit<AuditLog, '_id' | 'id'>, Document {}

const AuditLogSchema = new Schema<IAuditLogDocument>(
  {
    tenantId: { type: String, default: 'global', index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    action: { type: String, required: true, index: true },
    resource: { type: String, required: true },
    resourceId: String,
    ipAddress: { type: String, default: '127.0.0.1' },
    userAgent: { type: String, default: 'Internal System' },
    timestamp: { type: String, default: () => new Date().toISOString() },
    details: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const AuditLogModel = model<IAuditLogDocument>('AuditLog', AuditLogSchema);
