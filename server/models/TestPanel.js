const mongoose = require('mongoose');

const TestPanelSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    clinicalRationale: { type: String, required: true },
    includedTestSlugs: [{ type: String, index: true }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('TestPanel', TestPanelSchema);
