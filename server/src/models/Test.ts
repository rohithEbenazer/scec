import { Schema, model, Document } from 'mongoose';
import { MedicalTest } from '../../../shared/types';

export interface ITestDocument extends Omit<MedicalTest, '_id' | 'id'>, Document {}

const TestSchema = new Schema<ITestDocument>(
  {
    tenantId: { type: String, required: true, index: true, default: 'global' },
    name: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    canonicalName: { type: String, required: true, index: true },
    abbreviations: [{ type: String, index: true }],
    synonyms: [{ type: String, index: true }],
    category: [{ type: String, index: true }],
    subcategory: [String],
    specimenType: [String],
    loincCode: { type: String, index: true },
    icdCode: String,
    purpose: { type: String, required: true },
    clinicalUses: {
      screeningUse: String,
      diagnosticUse: String,
      monitoringUse: String,
    },
    preparation: String,
    fastingRequired: { type: Boolean, default: false },
    fastingDurationHours: Number,
    collectionMethod: String,
    collectionTube: String,
    turnaroundTime: String,
    methodology: [String],
    analytes: [String],
    units: [String],
    defaultReferenceRanges: [
      {
        unit: String,
        maleMin: Number,
        maleMax: Number,
        femaleMin: Number,
        femaleMax: Number,
        qualitative: String,
        ageGroup: String,
        notes: String,
      },
    ],
    criticalValues: {
      lowCritical: Number,
      highCritical: Number,
      unit: String,
      actionInstruction: String,
    },
    lowResultMeaning: String,
    highResultMeaning: String,
    positiveMeaning: String,
    negativeMeaning: String,
    falsePositiveFactors: [String],
    falseNegativeFactors: [String],
    factorsAffectingResults: [String],
    limitations: [String],
    relatedTests: [String],
    reflexTests: [String],
    followUpTests: [String],
    diseaseAssociations: [String],
    panelMemberships: [String],
    emergencyRelevance: { type: String, enum: ['low', 'moderate', 'high', 'critical'], default: 'low' },
    patientExplanation: { type: String, required: true },
    clinicianExplanation: { type: String, required: true },
    sourceReferences: [
      {
        organization: String,
        title: String,
        url: String,
        tier: Number,
        verifiedDate: String,
      },
    ],
    lastVerified: { type: String, default: () => new Date().toISOString().split('T')[0] },
    version: { type: Number, default: 1 },
    status: { type: String, enum: ['active', 'draft', 'deprecated'], default: 'active' },
  },
  { timestamps: true }
);

TestSchema.index({
  name: 'text',
  canonicalName: 'text',
  abbreviations: 'text',
  synonyms: 'text',
  purpose: 'text',
  analytes: 'text',
  diseaseAssociations: 'text',
});

export const TestModel = model<ITestDocument>('Test', TestSchema);
