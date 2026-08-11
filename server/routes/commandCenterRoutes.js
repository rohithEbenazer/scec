const express = require("express");
const router = express.Router();
const { getLiveStats } = require("../controllers/commandCenterController");
router.get("/stats", getLiveStats);
module.exports = router;
