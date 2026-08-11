const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const EMREncounter = require('../models/EMREncounter');
const PharmacyInventory = require('../models/PharmacyInventory');
const BillingInvoice = require('../models/BillingInvoice');

// In-Memory Fallback Datasets for instant demo
const MOCK_PATIENTS = [
  {
    mrn: 'HOSP-2026-00001234',
    firstName: 'John',
    lastName: 'Doe',
    dateOfBirth: '1985-06-15',
    gender: 'Male',
    bloodGroup: 'O+',
    contactPhone: '+1 (555) 234-5678',
    email: 'john.doe@example.com',
    emergencyContact: { name: 'Sarah Doe', relationship: 'Spouse', phone: '+1 (555) 987-6543' },
    allergies: ['Penicillin'],
    chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
    insuranceProvider: 'BlueCross Health',
    policyNumber: 'BC-998822'
  },
  {
    mrn: 'HOSP-2026-00005678',
    firstName: 'Jane',
    lastName: 'Smith',
    dateOfBirth: '1992-09-20',
    gender: 'Female',
    bloodGroup: 'A+',
    contactPhone: '+1 (555) 876-5432',
    email: 'jane.smith@example.com',
    emergencyContact: { name: 'Mark Smith', relationship: 'Brother', phone: '+1 (555) 123-4567' },
    allergies: ['Sulfa drugs'],
    chronicConditions: ['Hypothyroidism'],
    insuranceProvider: 'Aetna Global',
    policyNumber: 'AE-334411'
  }
];

const MOCK_APPOINTMENTS = [
  {
    appointmentId: 'APT-2026-1001',
    patientMrn: 'HOSP-2026-00001234',
    patientName: 'John Doe',
    department: 'Cardiology',
    doctorName: 'Dr. Robert Vance, MD',
    appointmentDate: new Date().toISOString().split('T')[0],
    slotTime: '09:30 AM',
    tokenNumber: 4,
    status: 'CHECKED_IN',
    type: 'OPD'
  },
  {
    appointmentId: 'APT-2026-1002',
    patientMrn: 'HOSP-2026-00005678',
    patientName: 'Jane Smith',
    department: 'Endocrinology',
    doctorName: 'Dr. Elena Rostova, MD',
    appointmentDate: new Date().toISOString().split('T')[0],
    slotTime: '10:15 AM',
    tokenNumber: 5,
    status: 'IN_CONSULTATION',
    type: 'OPD'
  }
];

const MOCK_TIMELINE = [
  { date: '2026-08-10 09:15 AM', type: 'APPOINTMENT', title: 'OPD Check-in', detail: 'Token #4 generated for Cardiology OPD with Dr. Robert Vance' },
  { date: '2026-08-10 09:30 AM', type: 'EMR', title: 'Vitals Recorded', detail: 'BP: 128/82 mmHg, Pulse: 74 bpm, Temp: 98.4°F, SpO2: 99%' },
  { date: '2026-08-10 09:45 AM', type: 'LAB', title: 'Lab Orders Placed', detail: 'Ordered: Complete Blood Count (CBC), Lipid Profile, Fasting Blood Glucose' },
  { date: '2026-08-10 10:00 AM', type: 'PHARMACY', title: 'Prescription Issued', detail: 'Atorvastatin 20mg (1x daily 30 days), Metformin 500mg (2x daily)' },
  { date: '2026-08-10 10:30 AM', type: 'BILLING', title: 'Invoice Settled', detail: 'Invoice INV-2026-8812 paid $145.00 via Credit Card' }
];

const getPatients = async (req, res) => {
  try {
    const dbPatients = await Patient.find().lean();
    res.json({ success: true, data: dbPatients.length > 0 ? dbPatients : MOCK_PATIENTS });
  } catch (err) {
    res.json({ success: true, data: MOCK_PATIENTS });
  }
};

const getAppointments = async (req, res) => {
  try {
    const dbApts = await Appointment.find().lean();
    res.json({ success: true, data: dbApts.length > 0 ? dbApts : MOCK_APPOINTMENTS });
  } catch (err) {
    res.json({ success: true, data: MOCK_APPOINTMENTS });
  }
};

const getPatientTimeline = async (req, res) => {
  const { mrn } = req.params;
  res.json({
    success: true,
    data: {
      mrn,
      patientName: 'John Doe',
      events: MOCK_TIMELINE
    }
  });
};

const getPharmacyInventory = async (req, res) => {
  res.json({
    success: true,
    data: [
      { itemCode: 'MED-101', genericName: 'Atorvastatin', brandName: 'Lipitor', form: 'Tablet', strength: '20mg', batchNumber: 'B-9921', expiryDate: '2027-12-31', stockQuantity: 450, reorderLevel: 50, unitPrice: 1.25 },
      { itemCode: 'MED-102', genericName: 'Metformin', brandName: 'Glucophage', form: 'Tablet', strength: '500mg', batchNumber: 'B-8832', expiryDate: '2028-06-30', stockQuantity: 1200, reorderLevel: 100, unitPrice: 0.45 },
      { itemCode: 'MED-103', genericName: 'Levothyroxine', brandName: 'Synthroid', form: 'Tablet', strength: '50mcg', batchNumber: 'B-7741', expiryDate: '2027-08-31', stockQuantity: 18, reorderLevel: 30, unitPrice: 0.85 }
    ]
  });
};

const getBillingInvoices = async (req, res) => {
  res.json({
    success: true,
    data: [
      { invoiceNumber: 'INV-2026-8812', patientMrn: 'HOSP-2026-00001234', patientName: 'John Doe', items: [{ description: 'OPD Doctor Consultation', category: 'OPD_CONSULTATION', amount: 80 }, { description: 'Lipid Profile Lab Test', category: 'LAB_TEST', amount: 65 }], totalAmount: 145, netAmount: 145, paymentStatus: 'PAID', paymentMethod: 'CREDIT_CARD' }
    ]
  });
};

module.exports = {
  getPatients,
  getAppointments,
  getPatientTimeline,
  getPharmacyInventory,
  getBillingInvoices
};
