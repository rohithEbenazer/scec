const express = require("express");
const router = express.Router();
const { getBeds, updateBedStatus, admitPatient } = require("../controllers/bedController");
router.get("/", getBeds);
router.patch("/:id/status", updateBedStatus);
router.post("/:id/admit", admitPatient);
module.exports = router;
