const mongoose = require("mongoose");
const aiCallLogSchema = new mongoose.Schema({
  sessionId: { type: String },
  userId: { type: String },
  feature: { type: String, enum: ["COPILOT_ASK","COPILOT_SUMMARIZE","COPILOT_COMPARE","RAG_QUERY","REPORT_OCR","CDS_CHECK"], required: true },
  engine: { type: String, default: "unknown" },
  promptTokens: { type: Number },
  completionTokens: { type: Number },
  latencyMs: { type: Number },
  outputValid: { type: Boolean, default: true },
  doctorOverrode: { type: Boolean, default: false },
  hallucinationFlagged: { type: Boolean, default: false },
  errorOccurred: { type: Boolean, default: false },
  errorMessage: { type: String },
  patientMrn: { type: String },
  costUSD: { type: Number }
}, { timestamps: true });
module.exports = mongoose.model("AICallLog", aiCallLogSchema);
