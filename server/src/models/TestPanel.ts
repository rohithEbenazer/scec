import { Schema, model, Document } from 'mongoose';
import { TestPanel } from '../../../shared/types';

export interface ITestPanelDocument extends Omit<TestPanel, '_id' | 'id'>, Document {}

const TestPanelSchema = new Schema<ITestPanelDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    clinicalRationale: { type: String, required: true },
    includedTestSlugs: [{ type: String, index: true }],
  },
  { timestamps: true }
);

export const TestPanelModel = model<ITestPanelDocument>('TestPanel', TestPanelSchema);
