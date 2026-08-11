const express = require("express");
const router = express.Router();
const { getPatientQR, getSampleQR } = require("../controllers/qrController");
router.get("/patient/:mrn", getPatientQR);
router.get("/sample", getSampleQR);
module.exports = router;
