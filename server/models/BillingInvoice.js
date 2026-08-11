const mongoose = require('mongoose');

const billingInvoiceSchema = new mongoose.Schema({
  invoiceNumber: {
    type: String,
    required: true,
    unique: true,
    default: () => `INV-2026-${Math.floor(10000 + Math.random() * 90000)}`
  },
  patientMrn: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  items: [{
    description: String,
    category: { type: String, enum: ['OPD_CONSULTATION', 'LAB_TEST', 'PHARMACY', 'PROCEDURE'] },
    amount: Number
  }],
  totalAmount: { type: Number, required: true },
  taxAmount: { type: Number, default: 0 },
  netAmount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['UNPAID', 'PARTIALLY_PAID', 'PAID', 'INSURANCE_CLAIM_PENDING'], default: 'PAID' },
  paymentMethod: { type: String, enum: ['CASH', 'CREDIT_CARD', 'INSURANCE', 'UPI'], default: 'CREDIT_CARD' },
  tenantId: { type: String, default: 'default-hospital' }
}, {
  timestamps: true
});

module.exports = mongoose.model('BillingInvoice', billingInvoiceSchema);
