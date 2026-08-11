const BloodUnit = require("../models/BloodUnit");
const BloodDonor = require("../models/BloodDonor");
const BloodRequest = require("../models/BloodRequest");

const BLOOD_GROUPS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];

const seedInventory = async () => {
  const count = await BloodUnit.countDocuments();
  if (count === 0) {
    const units = [];
    const now = new Date();
    let i = 1;
    for (const bg of BLOOD_GROUPS) {
      const qty = bg === "O+" ? 8 : bg === "A+" ? 6 : bg === "B+" ? 5 : 3;
      for (let q = 0; q < qty; q++) {
        const collectedAt = new Date(now - Math.random() * 20 * 86400000);
        const expiryDate = new Date(collectedAt.getTime() + 35 * 86400000);
        units.push({ unitId: `BU-${String(i++).padStart(4,"0")}`, bloodGroup: bg, component: q%2===0?"PACKED_RBC":"FRESH_FROZEN_PLASMA", collectedAt, expiryDate, status: "AVAILABLE", testResults:{ hiv:false,hbsAg:false,hcv:false,vdrl:false,malaria:false } });
      }
    }
    await BloodUnit.insertMany(units);
    console.log("[BloodBank] Seeded initial blood inventory");
  }
};

const getInventory = async (req, res) => {
  try {
    await seedInventory();
    const units = await BloodUnit.find({ status: { $in: ["AVAILABLE","QUARANTINE","RESERVED"] } }).lean();
    const byGroup = {};
    BLOOD_GROUPS.forEach(g => { byGroup[g] = units.filter(u => u.bloodGroup === g && u.status === "AVAILABLE"); });
    res.json({ success: true, data: units, byGroup, summary: { total: units.length, available: units.filter(u=>u.status==="AVAILABLE").length, reserved: units.filter(u=>u.status==="RESERVED").length, quarantine: units.filter(u=>u.status==="QUARANTINE").length } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createRequest = async (req, res) => {
  try {
    const request = new BloodRequest(req.body);
    await request.save();
    const available = await BloodUnit.countDocuments({ bloodGroup: req.body.bloodGroup, status: "AVAILABLE" });
    res.status(201).json({ success: true, data: request, availableUnits: available });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const issueBlood = async (req, res) => {
  try {
    const { requestId, unitIds, issuedBy } = req.body;
    await BloodUnit.updateMany({ unitId: { $in: unitIds } }, { status: "ISSUED", issuedAt: new Date(), issuedToMrn: req.body.patientMrn });
    const request = await BloodRequest.findOneAndUpdate({ requestId }, { status: "ISSUED", issuedUnits: unitIds, issuedAt: new Date(), issuedBy, crossMatchResult: "COMPATIBLE" }, { new: true });
    res.json({ success: true, data: request });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getRequests = async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const requests = await BloodRequest.find(query).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: requests, count: requests.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const addDonor = async (req, res) => {
  try {
    const donor = new BloodDonor(req.body);
    await donor.save();
    res.status(201).json({ success: true, data: donor });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getDonors = async (req, res) => {
  try {
    const donors = await BloodDonor.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json({ success: true, data: donors });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getInventory, createRequest, issueBlood, getRequests, addDonor, getDonors };
