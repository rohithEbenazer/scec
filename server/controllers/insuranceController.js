const InsuranceClaim = require("../models/InsuranceClaim");
const getClaims = async (req, res) => {
  try {
    const { mrn, status } = req.query;
    const query = {};
    if (mrn) query.patientMrn = mrn;
    if (status) query.status = status;
    const claims = await InsuranceClaim.find(query).sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: claims, count: claims.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const createClaim = async (req, res) => {
  try {
    const claim = new InsuranceClaim({ ...req.body, status: "DRAFT" });
    await claim.save();
    res.status(201).json({ success: true, data: claim });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const submitClaim = async (req, res) => {
  try {
    const claim = await InsuranceClaim.findByIdAndUpdate(req.params.id, { status: "SUBMITTED", submittedAt: new Date(), submittedBy: req.body.submittedBy }, { new: true });
    if (!claim) return res.status(404).json({ success: false, message: "Claim not found" });
    res.json({ success: true, data: claim });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const updateClaimStatus = async (req, res) => {
  try {
    const { status, approvedAmount, settledAmount, rejectionReason, notes } = req.body;
    const update = { status, notes };
    if (status === "APPROVED") { update.approvedAmount = approvedAmount; update.reviewedAt = new Date(); }
    if (status === "REJECTED") { update.rejectionReason = rejectionReason; update.reviewedAt = new Date(); }
    if (status === "SETTLED") { update.settledAmount = settledAmount; update.settledAt = new Date(); }
    const claim = await InsuranceClaim.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json({ success: true, data: claim });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { getClaims, createClaim, submitClaim, updateClaimStatus };
