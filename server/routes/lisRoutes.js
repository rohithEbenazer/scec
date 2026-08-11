const express = require("express");
const router = express.Router();
const { listSamples, createSample, updateStatus, getSampleByAccession } = require("../controllers/lisController");
router.get("/", listSamples);
router.get("/accession/:accessionNumber", getSampleByAccession);
router.post("/", createSample);
router.patch("/:id/status", updateStatus);
module.exports = router;
