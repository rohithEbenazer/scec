import { Schema, model, Document } from 'mongoose';
import { MedicalReport } from '../../../shared/types';

export interface IMedicalReportDocument extends Omit<MedicalReport, '_id' | 'id'>, Document {}

const ExtractedResultItemSchema = new Schema({
  id: { type: String, required: true },
  rawTestName: { type: String, required: true },
  canonicalTestName: { type: String, required: true },
  matchedTestSlug: String,
  numericValue: Number,
  qualitativeValue: String,
  unit: { type: String, required: true },
  labReferenceRangeRaw: { type: String, required: true },
  labReferenceMin: Number,
  labReferenceMax: Number,
  flag: {
    type: String,
    enum: ['low', 'normal', 'high', 'critical', 'positive', 'negative', 'inconclusive'],
    default: 'normal',
  },
  extractionConfidence: { type: Number, default: 1.0 },
  isVerified: { type: Boolean, default: false },
});

const MedicalReportSchema = new Schema<IMedicalReportDocument>(
  {
    tenantId: { type: String, default: 'global', index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    reportNumber: { type: String, required: true, index: true },
    patientName: String,
    patientAge: Number,
    patientGender: { type: String, enum: ['male', 'female', 'other'] },
    labName: String,
    reportDate: { type: String, required: true },
    fileName: { type: String, required: true },
    fileUrl: String,
    extractionConfidence: { type: Number, default: 0.95 },
    status: {
      type: String,
      enum: ['uploaded', 'extracted', 'verified', 'analyzed'],
      default: 'uploaded',
    },
    results: [ExtractedResultItemSchema],
  },
  { timestamps: true }
);

export const MedicalReportModel = model<IMedicalReportDocument>('MedicalReport', MedicalReportSchema);
