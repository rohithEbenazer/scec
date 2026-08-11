const mongoose = require('mongoose');

const SourceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    organization: { type: String, required: true, index: true },
    url: { type: String, required: true },
    sourceType: {
      type: String,
      enum: ['government', 'academic', 'society', 'peer_reviewed', 'reference', 'laboratory'],
      required: true,
    },
    tier: { type: Number, enum: [1, 2, 3, 4, 5], required: true, index: true },
    authorityLevel: { type: Number, required: true },
    publicationDate: String,
    accessedDate: { type: String, required: true },
    lastVerified: { type: String, required: true },
    contentHash: { type: String, required: true },
    status: {
      type: String,
      enum: ['verified', 'outdated', 'disputed', 'deprecated'],
      default: 'verified',
    },
    claimsSupported: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Source', SourceSchema);
