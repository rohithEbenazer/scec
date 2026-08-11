const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin', 'editor', 'medical_reviewer'], default: 'user' },
    tenantId: { type: String, default: 'global', index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
