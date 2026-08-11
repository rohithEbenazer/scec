const express = require("express");
const router = express.Router();
const { checkMedications } = require("../controllers/medicationSafetyController");
router.post("/check", checkMedications);
module.exports = router;
