const mongoose = require('mongoose');

const aiReviewSchema = new mongoose.Schema({
  reviewId: {
    type: String,
    required: true,
    unique: true,
    default: () => `REV-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`
  },
  reportId: { type: String, required: true, index: true },
  doctorId: { type: String, required: true },
  doctorName: { type: String, required: true },
  decision: { type: String, enum: ['PENDING_REVIEW', 'APPROVED', 'EDITED', 'REJECTED'], default: 'PENDING_REVIEW' },
  aiGeneratedOutput: { type: Object, required: true },
  editedOutput: { type: Object },
  reviewNotes: { type: String },
  reviewedAt: { type: Date }
}, {
  timestamps: true
});

module.exports = mongoose.model('AIReview', aiReviewSchema);
