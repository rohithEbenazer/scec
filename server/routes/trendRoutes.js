const express = require("express");
const router = express.Router();
const { getPatientTestTrend, getAllPatientTrends } = require("../controllers/trendController");

router.get("/:mrn", getAllPatientTrends);
router.get("/:mrn/:testName", getPatientTestTrend);

module.exports = router;
