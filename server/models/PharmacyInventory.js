const mongoose = require('mongoose');

const pharmacyInventorySchema = new mongoose.Schema({
  itemCode: {
    type: String,
    required: true,
    unique: true,
    default: () => `MED-2026-${Math.floor(100 + Math.random() * 900)}`
  },
  genericName: { type: String, required: true },
  brandName: { type: String, required: true },
  form: { type: String, enum: ['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment'], default: 'Tablet' },
  strength: { type: String, required: true },
  batchNumber: { type: String, required: true },
  expiryDate: { type: String, required: true },
  stockQuantity: { type: Number, required: true, default: 100 },
  reorderLevel: { type: Number, default: 20 },
  unitPrice: { type: Number, required: true },
  supplier: { type: String, default: 'Apex Pharma Distributors' },
  tenantId: { type: String, default: 'default-hospital' }
}, {
  timestamps: true
});

module.exports = mongoose.model('PharmacyInventory', pharmacyInventorySchema);
