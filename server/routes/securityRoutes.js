const express = require("express");
const router = express.Router();
const { getAnomalies, resolveAnomaly } = require("../controllers/securityController");
router.get("/anomalies", getAnomalies);
router.patch("/anomalies/:id/resolve", resolveAnomaly);
module.exports = router;
