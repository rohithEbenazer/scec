const LabOrderSet = require("../models/LabOrderSet");

const PRESET_ORDER_SETS = [
  { name: "Diabetes Panel", description: "Comprehensive diabetes monitoring panel", category: "Endocrinology", isDefault: true, tests: [{ testName: "Fasting Blood Glucose" }, { testName: "HbA1c" }, { testName: "Insulin" }, { testName: "C-Peptide" }, { testName: "Urine Microalbumin" }] },
  { name: "Renal / Kidney Panel", description: "Kidney function assessment", category: "Nephrology", isDefault: true, tests: [{ testName: "Serum Creatinine" }, { testName: "Blood Urea Nitrogen (BUN)" }, { testName: "eGFR" }, { testName: "Serum Uric Acid" }, { testName: "Urine Routine & Microscopy" }] },
  { name: "Liver Function Panel (LFT)", description: "Complete liver function assessment", category: "Gastroenterology", isDefault: true, tests: [{ testName: "SGOT (AST)" }, { testName: "SGPT (ALT)" }, { testName: "ALP" }, { testName: "Total Bilirubin" }, { testName: "Direct Bilirubin" }, { testName: "Total Protein" }, { testName: "Serum Albumin" }] },
  { name: "Complete Blood Count (CBC)", description: "Full blood cell analysis", category: "Hematology", isDefault: true, tests: [{ testName: "Hemoglobin" }, { testName: "RBC Count" }, { testName: "WBC Count" }, { testName: "Platelet Count" }, { testName: "Hematocrit (PCV)" }, { testName: "Differential Count" }] },
  { name: "Thyroid Panel", description: "Thyroid function assessment", category: "Endocrinology", isDefault: true, tests: [{ testName: "TSH" }, { testName: "Free T3" }, { testName: "Free T4" }, { testName: "Anti-TPO" }] },
  { name: "Pre-Operative Panel", description: "Standard pre-surgery workup", category: "Surgery", isDefault: true, tests: [{ testName: "CBC" }, { testName: "Blood Group & Rh" }, { testName: "PT/INR" }, { testName: "aPTT" }, { testName: "Serum Creatinine" }, { testName: "Fasting Blood Glucose" }, { testName: "ECG" }, { testName: "Chest X-Ray" }] },
  { name: "Emergency Panel", description: "Rapid emergency workup", category: "Emergency", isDefault: true, tests: [{ testName: "CBC", priority: "STAT" }, { testName: "Blood Group & Crossmatch", priority: "STAT" }, { testName: "Serum Electrolytes", priority: "STAT" }, { testName: "Serum Creatinine", priority: "STAT" }, { testName: "ABG", priority: "STAT" }, { testName: "Serum Lactate", priority: "STAT" }] },
  { name: "Cardiac Panel", description: "Cardiac risk and function assessment", category: "Cardiology", isDefault: true, tests: [{ testName: "Lipid Profile" }, { testName: "Troponin I" }, { testName: "CK-MB" }, { testName: "NT-proBNP" }, { testName: "hs-CRP" }, { testName: "Homocysteine" }] }
];

const seedPresets = async () => {
  const count = await LabOrderSet.countDocuments({ isDefault: true });
  if (count === 0) {
    await LabOrderSet.insertMany(PRESET_ORDER_SETS.map((p) => ({ ...p, createdBy: "system" })));
    console.log("[LabOrderSet] Seeded 8 default order sets");
  }
};

const listOrderSets = async (req, res) => {
  try {
    await seedPresets();
    const sets = await LabOrderSet.find({ isActive: true }).lean();
    res.json({ success: true, data: sets, count: sets.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createOrderSet = async (req, res) => {
  try {
    const orderSet = new LabOrderSet({ ...req.body, createdBy: req.user?.name || "admin" });
    await orderSet.save();
    res.status(201).json({ success: true, data: orderSet });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const placeOrder = async (req, res) => {
  try {
    const set = await LabOrderSet.findById(req.params.id).lean();
    if (!set) return res.status(404).json({ success: false, message: "Order set not found" });
    const { patientMrn, doctorName, priority, notes } = req.body;
    res.json({ success: true, data: { orderId: `ORD-${Date.now()}`, orderSet: set.name, tests: set.tests, patientMrn, doctorName, priority: priority || "ROUTINE", notes, orderedAt: new Date().toISOString(), status: "PENDING" } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { listOrderSets, createOrderSet, placeOrder, seedPresets };
