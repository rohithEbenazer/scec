# MongoDB Mongoose Database Schema & Data Models

## 1. Schema Design Principles

The database layer is built on MongoDB using Mongoose ODM with TypeScript.

Key Design Criteria:
- **Multi-Tenant Row Isolation**: Every document includes an indexed `tenantId` field to enforce multi-tenant isolation.
- **Reference vs Embed Strategy**: Core entities (Tests, Users, Sources, Reports) use references for normalized data reuse. Small, tightly-coupled structures (ReferenceRanges, Results, Aliases) are embedded as subdocuments.
- **Indexing Strategy**: Multi-key compound indexes support ultra-fast fuzzy search, category filtering, and report lookup (<100ms execution).
- **Audit Compliance**: Automatic `createdAt`, `updatedAt`, and version keys (`__v`) on all collections.

---

## 2. Collection Overview (18 Core Collections)

1. `users` — User profiles, auth credentials, preferences, multi-tenant roles.
2. `tests` — Master canonical medical test definitions, clinical utility, preparation.
3. `categories` — Flexible hierarchical category system (14 primary categories).
4. `testAliases` — Synonyms, informal names, and abbreviation mapping rules.
5. `testPanels` — Diagnostic panels (e.g., CMP, Lipid Panel, Thyroid Panel).
6. `analytes` — Specific biomolecules/measured entities (e.g., Glucose, Troponin I).
7. `referenceRanges` — Demographically segmented baseline ranges (age, sex, unit).
8. `sources` — Authoritative medical reference citations (5-tier system).
9. `claims` — Specific medical facts grounded in verified sources.
10. `medicalReports` — Uploaded patient report header metadata and processing status.
11. `reportResults` — Extracted analyte values, units, lab reference ranges, and flags.
12. `reportFiles` — File metadata, storage path/S3 keys, mime types, hashes.
13. `analysisSessions` — Patient report interpretation sessions and RAG chat contexts.
14. `analysisMessages` — Individual RAG queries, assistant responses, citations, safety status.
15. `resultTrends` — Aggregated longitudinal time-series data for patient analytes.
16. `articles` — Educational medical articles, test guides, and FAQs.
17. `adminUsers` — Elevated administrative accounts, roles, permission scopes.
18. `auditLogs` — Immutable HIPAA compliance audit trail logging PHI accesses.

---

## 3. Mongoose Schemas & TypeScript Definitions

### 3.1 `TestSchema` (`tests` collection)
```typescript
import { Schema, model, Document, Types } from 'mongoose';

export interface ITest extends Document {
  tenantId: string;
  name: string;
  slug: string;
  canonicalName: string;
  abbreviations: string[];
  synonyms: string[];
  categoryIds: Types.ObjectId[];
  subcategory: string[];
  specimenType: string[];
  loincCode?: string;
  icdCode?: string;
  purpose: string;
  clinicalUses: {
    screeningUse: string;
    diagnosticUse: string;
    monitoringUse: string;
  };
  preparation: string;
  fastingRequired: boolean;
  fastingDurationHours?: number;
  collectionMethod: string;
  collectionTube?: string;
  turnaroundTime: string;
  methodology: string[];
  analytes: string[];
  units: string[];
  defaultReferenceRanges: {
    unit: string;
    maleMin?: number;
    maleMax?: number;
    femaleMin?: number;
    femaleMax?: number;
    qualitative?: string;
  }[];
  criticalValues?: {
    lowCritical?: number;
    highCritical?: number;
    unit: string;
    actionInstruction: string;
  };
  lowResultMeaning: string;
  highResultMeaning: string;
  positiveMeaning?: string;
  negativeMeaning?: string;
  falsePositiveFactors: string[];
  falseNegativeFactors: string[];
  factorsAffectingResults: string[];
  limitations: string[];
  relatedTestIds: Types.ObjectId[];
  reflexTestIds: Types.ObjectId[];
  followUpTestIds: Types.ObjectId[];
  diseaseAssociations: string[];
  panelIds: Types.ObjectId[];
  emergencyRelevance: 'low' | 'moderate' | 'high' | 'critical';
  patientExplanation: string;
  clinicianExplanation: string;
  sourceIds: Types.ObjectId[];
  lastVerified: Date;
  version: number;
  status: 'active' | 'draft' | 'deprecated';
}

const TestSchema = new Schema<ITest>({
  tenantId: { type: String, required: true, index: true, default: 'global' },
  name: { type: String, required: true, index: true },
  slug: { type: String, required: true, unique: true, index: true },
  canonicalName: { type: String, required: true, index: true },
  abbreviations: [{ type: String, index: true }],
  synonyms: [{ type: String, index: true }],
  categoryIds: [{ type: Schema.Types.ObjectId, ref: 'Category', index: true }],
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
  defaultReferenceRanges: [{
    unit: String,
    maleMin: Number,
    maleMax: Number,
    femaleMin: Number,
    femaleMax: Number,
    qualitative: String,
  }],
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
  relatedTestIds: [{ type: Schema.Types.ObjectId, ref: 'Test' }],
  reflexTestIds: [{ type: Schema.Types.ObjectId, ref: 'Test' }],
  followUpTestIds: [{ type: Schema.Types.ObjectId, ref: 'Test' }],
  diseaseAssociations: [String],
  panelIds: [{ type: Schema.Types.ObjectId, ref: 'TestPanel' }],
  emergencyRelevance: { type: String, enum: ['low', 'moderate', 'high', 'critical'], default: 'low' },
  patientExplanation: { type: String, required: true },
  clinicianExplanation: { type: String, required: true },
  sourceIds: [{ type: Schema.Types.ObjectId, ref: 'Source' }],
  lastVerified: { type: Date, default: Date.now },
  version: { type: Number, default: 1 },
  status: { type: String, enum: ['active', 'draft', 'deprecated'], default: 'active' },
}, { timestamps: true });

TestSchema.index({ name: 'text', canonicalName: 'text', abbreviations: 'text', synonyms: 'text', purpose: 'text' });
export const TestModel = model<ITest>('Test', TestSchema);
```

---

### 3.2 `MedicalReportSchema` & `ReportResultSchema` (`medicalReports` & `reportResults`)
```typescript
export interface IMedicalReport extends Document {
  tenantId: string;
  userId: Types.ObjectId;
  reportNumber: string;
  patientName?: string;
  patientAge?: number;
  patientGender?: 'male' | 'female' | 'other';
  labName?: string;
  reportDate: Date;
  fileId: Types.ObjectId;
  extractionConfidence: number; // 0.0 to 1.0
  status: 'uploaded' | 'extracted' | 'verified' | 'analyzed';
  verificationNotes?: string;
}

export interface IReportResult extends Document {
  tenantId: string;
  reportId: Types.ObjectId;
  testId?: Types.ObjectId;
  rawTestName: string;
  canonicalTestName: string;
  numericValue?: number;
  qualitativeValue?: string;
  unit: string;
  labReferenceRangeRaw: string;
  labReferenceMin?: number;
  labReferenceMax?: number;
  flag: 'low' | 'normal' | 'high' | 'critical' | 'positive' | 'negative' | 'inconclusive';
  extractionConfidence: number;
  isUserVerified: boolean;
}
```

---

### 3.3 `AuditLogSchema` (`auditLogs` collection)
```typescript
export interface IAuditLog extends Document {
  tenantId: string;
  userId: Types.ObjectId;
  action: string;
  resource: string;
  resourceId?: string;
  ipAddress: string;
  userAgent: string;
  timestamp: Date;
  details?: Record<string, any>;
}
```

---

## 4. Encryption & Security Specifications

- **Field-Level PHI Encryption**: Sensitive patient identifiers (`patientName`, `patientDOB`) in `medicalReports` are encrypted using AES-256-GCM before writing to MongoDB.
- **Hash Indexes for Searching**: Hashed values (HMAC-SHA256) of patient email and report number are indexed to enable exact lookup without exposing raw PHI.
