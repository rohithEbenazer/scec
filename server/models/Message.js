const mongoose = require("mongoose");
const messageSchema = new mongoose.Schema({
  threadId: { type: String, required: true, index: true },
  patientMrn: { type: String, required: true, index: true },
  senderId: { type: String, required: true },
  senderName: { type: String },
  senderRole: { type: String, enum: ["PATIENT","DOCTOR","NURSE","ADMIN"], required: true },
  recipientId: { type: String, required: true },
  recipientRole: { type: String },
  body: { type: String, required: true },
  attachments: [{ fileName: String, url: String, fileType: String }],
  readAt: { type: Date, default: null },
  isRead: { type: Boolean, default: false },
  appointmentContext: { type: String },
  tenantId: { type: String, default: "default-hospital" }
}, { timestamps: true });
module.exports = mongoose.model("Message", messageSchema);
