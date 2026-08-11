const express = require("express");
const router = express.Router();
const { getStats, getLogs, logCall } = require("../controllers/aiEvalController");
router.get("/stats", getStats);
router.get("/logs", getLogs);
router.post("/log", logCall);
module.exports = router;
