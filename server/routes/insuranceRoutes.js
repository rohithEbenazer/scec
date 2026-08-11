const express = require("express");
const router = express.Router();
const { getClaims, createClaim, submitClaim, updateClaimStatus } = require("../controllers/insuranceController");
router.get("/", getClaims);
router.post("/", createClaim);
router.post("/:id/submit", submitClaim);
router.patch("/:id/status", updateClaimStatus);
module.exports = router;
