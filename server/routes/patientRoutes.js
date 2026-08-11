const express = require("express");
const router = express.Router();
const { getTimeline, listPatients } = require("../controllers/patientController");
router.get("/", listPatients);
router.get("/:mrn/timeline", getTimeline);
module.exports = router;
