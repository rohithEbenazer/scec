// Shared TypeScript Type Definitions for Medical Test Analysis & Research Platform

export type TierLevel = 1 | 2 | 3 | 4 | 5;

export type EmergencyRelevance = 'low' | 'moderate' | 'high' | 'critical';

export type ResultFlag = 'low' | 'normal' | 'high' | 'critical' | 'positive' | 'negative' | 'inconclusive';

export type UserRole = 'user' | 'admin' | 'editor' | 'medical_reviewer';

export interface DefaultReferenceRange {
  unit: string;
  maleMin?: number;
  maleMax?: number;
  femaleMin?: number;
  femaleMax?: number;
  qualitative?: string;
  ageGroup?: string;
  notes?: string;
}

export interface CriticalValues {
  lowCritical?: number;
  highCritical?: number;
  unit: string;
  actionInstruction: string;
}

export interface MedicalTest {
  _id?: string;
  id?: string;
  tenantId: string;
  name: string;
  slug: string;
  canonicalName: string;
  abbreviations: string[];
  synonyms: string[];
  category: string[];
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
  defaultReferenceRanges: DefaultReferenceRange[];
  criticalValues?: CriticalValues;
  lowResultMeaning: string;
  highResultMeaning: string;
  positiveMeaning?: string;
  negativeMeaning?: string;
  falsePositiveFactors: string[];
  falseNegativeFactors: string[];
  factorsAffectingResults: string[];
  limitations: string[];
  relatedTests?: string[];
  reflexTests?: string[];
  followUpTests?: string[];
  diseaseAssociations: string[];
  panelMemberships?: string[];
  emergencyRelevance: EmergencyRelevance;
  patientExplanation: string;
  clinicianExplanation: string;
  sourceReferences?: SourceReference[];
  lastVerified: string;
  version: number;
  status: 'active' | 'draft' | 'deprecated';
}

export interface Category {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  description: string;
  subcategories: string[];
  icon: string;
  testCount?: number;
}

export interface MedicalSource {
  _id?: string;
  id: string;
  title: string;
  organization: string;
  url: string;
  sourceType: 'government' | 'academic' | 'society' | 'peer_reviewed' | 'reference' | 'laboratory';
  tier: TierLevel;
  authorityLevel: number;
  publicationDate?: string;
  accessedDate: string;
  lastVerified: string;
  contentHash: string;
  status: 'verified' | 'outdated' | 'disputed' | 'deprecated';
  claimsSupported: string[];
}

export interface SourceReference {
  organization: string;
  title: string;
  url: string;
  tier: TierLevel;
  verifiedDate: string;
}

export interface ExtractedResultItem {
  id: string;
  rawTestName: string;
  canonicalTestName: string;
  matchedTestSlug?: string;
  numericValue?: number;
  qualitativeValue?: string;
  unit: string;
  labReferenceRangeRaw: string;
  labReferenceMin?: number;
  labReferenceMax?: number;
  flag: ResultFlag;
  extractionConfidence: number;
  isVerified: boolean;
}

export interface MedicalReport {
  _id?: string;
  id: string;
  tenantId: string;
  userId?: string;
  reportNumber: string;
  patientName?: string;
  patientAge?: number;
  patientGender?: 'male' | 'female' | 'other';
  labName?: string;
  reportDate: string;
  fileName: string;
  fileUrl?: string;
  extractionConfidence: number;
  status: 'uploaded' | 'extracted' | 'verified' | 'analyzed';
  results: ExtractedResultItem[];
  createdAt: string;
}

export interface AnalyteAnalysis {
  testName: string;
  canonicalSlug?: string;
  reportedValue: number | string;
  unit: string;
  labReferenceRange: string;
  status: ResultFlag;
  statusLabel: string;
  explanation: string;
  possibleNonDiagnosticFactors: string[];
  questionsForClinician: string[];
  relatedTestsToDiscuss: string[];
  sources: SourceReference[];
  isCriticalAlert?: boolean;
}

export interface AnalysisResponse {
  reportId: string;
  analysisTimestamp: string;
  disclaimer: string;
  overallSummary: string;
  analyteInterpretations: AnalyteAnalysis[];
  criticalAlerts: string[];
}

export interface TestPanel {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  clinicalRationale: string;
  includedTestSlugs: string[];
}

export interface UserProfile {
  _id?: string;
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tenantId: string;
  createdAt: string;
}

export interface AuditLog {
  _id?: string;
  id: string;
  tenantId: string;
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
  details?: Record<string, any>;
}
