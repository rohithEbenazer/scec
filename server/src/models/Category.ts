import { Schema, model, Document } from 'mongoose';
import { Category } from '../../../shared/types';

export interface ICategoryDocument extends Omit<Category, '_id' | 'id'>, Document {}

const CategorySchema = new Schema<ICategoryDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    subcategories: [String],
    icon: { type: String, required: true },
    testCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const CategoryModel = model<ICategoryDocument>('Category', CategorySchema);
