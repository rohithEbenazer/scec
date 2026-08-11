import { Schema, model, Document } from 'mongoose';
import { UserProfile } from '../../../shared/types';

export interface IUserDocument extends Omit<UserProfile, '_id' | 'id'>, Document {
  passwordHash: string;
}

const UserSchema = new Schema<IUserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin', 'editor', 'medical_reviewer'], default: 'user' },
    tenantId: { type: String, default: 'global', index: true },
  },
  { timestamps: true }
);

export const UserModel = model<IUserDocument>('User', UserSchema);
