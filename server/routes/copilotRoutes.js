const express = require("express");
const router = express.Router();
const { ask, summarize, compare } = require("../controllers/copilotController");
router.post("/ask", ask);
router.post("/summarize/:mrn", summarize);
router.post("/compare/:mrn", compare);
module.exports = router;
