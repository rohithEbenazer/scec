const express = require("express");
const router = express.Router();
const { runCheck } = require("../controllers/cdsController");
router.post("/check", runCheck);
module.exports = router;
