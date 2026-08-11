const Bed = require("../models/Bed");

const SEED_BEDS = [
  ...Array.from({length:8},(_,i)=>({bedId:`ICU-A${String(i+1).padStart(2,"0")}`,ward:"ICU",roomNumber:`A${i+1}`,bedNumber:`A${String(i+1).padStart(2,"0")}`,status:["AVAILABLE","OCCUPIED","OCCUPIED","CLEANING","AVAILABLE","OCCUPIED","RESERVED","AVAILABLE"][i]})),
  ...Array.from({length:12},(_,i)=>({bedId:`GEN-B${String(i+1).padStart(2,"0")}`,ward:"GENERAL",roomNumber:`B${Math.ceil((i+1)/2)}`,bedNumber:`B${String(i+1).padStart(2,"0")}`,status:i%3===0?"AVAILABLE":i%5===0?"CLEANING":"OCCUPIED"})),
  ...Array.from({length:8},(_,i)=>({bedId:`MAT-C${String(i+1).padStart(2,"0")}`,ward:"MATERNITY",roomNumber:`C${i+1}`,bedNumber:`C${String(i+1).padStart(2,"0")}`,status:i%2===0?"AVAILABLE":"OCCUPIED"})),
  ...Array.from({length:8},(_,i)=>({bedId:`PED-D${String(i+1).padStart(2,"0")}`,ward:"PEDIATRIC",roomNumber:`D${i+1}`,bedNumber:`D${String(i+1).padStart(2,"0")}`,status:i%4===0?"MAINTENANCE":i%3===0?"OCCUPIED":"AVAILABLE"})),
  ...Array.from({length:4},(_,i)=>({bedId:`EMG-E${String(i+1).padStart(2,"0")}`,ward:"EMERGENCY",roomNumber:`E${i+1}`,bedNumber:`E${String(i+1).padStart(2,"0")}`,status:i===0?"OCCUPIED":"AVAILABLE"}))
];

const seedBeds = async () => {
  const count = await Bed.countDocuments();
  if (count === 0) {
    await Bed.insertMany(SEED_BEDS);
    console.log("[Bed] Seeded 40 beds");
  }
};

const getBeds = async (req, res) => {
  try {
    await seedBeds();
    const { ward, status } = req.query;
    const query = {};
    if (ward) query.ward = ward.toUpperCase();
    if (status) query.status = status.toUpperCase();
    const beds = await Bed.find(query).lean();
    const summary = { total: beds.length, available: beds.filter(b=>b.status==="AVAILABLE").length, occupied: beds.filter(b=>b.status==="OCCUPIED").length, cleaning: beds.filter(b=>b.status==="CLEANING").length, reserved: beds.filter(b=>b.status==="RESERVED").length, maintenance: beds.filter(b=>b.status==="MAINTENANCE").length };
    res.json({ success: true, data: beds, summary });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateBedStatus = async (req, res) => {
  try {
    const { status, currentPatientMrn, currentPatientName } = req.body;
    const update = { status };
    if (status === "OCCUPIED") { update.currentPatientMrn = currentPatientMrn; update.currentPatientName = currentPatientName; update.admittedAt = new Date(); }
    if (status === "AVAILABLE" || status === "CLEANING") { update.currentPatientMrn = null; update.currentPatientName = null; update.admittedAt = null; }
    const bed = await Bed.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!bed) return res.status(404).json({ success: false, message: "Bed not found" });
    res.json({ success: true, data: bed });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const admitPatient = async (req, res) => {
  try {
    const { currentPatientMrn, currentPatientName, expectedDischarge } = req.body;
    const bed = await Bed.findByIdAndUpdate(req.params.id, { status: "OCCUPIED", currentPatientMrn, currentPatientName, admittedAt: new Date(), expectedDischarge: expectedDischarge ? new Date(expectedDischarge) : null }, { new: true });
    if (!bed) return res.status(404).json({ success: false, message: "Bed not found" });
    res.json({ success: true, data: bed });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getBeds, updateBedStatus, admitPatient };
