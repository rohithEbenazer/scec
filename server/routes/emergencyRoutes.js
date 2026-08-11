const express = require("express");
const router = express.Router();
const { getActiveCases, registerCase, setTriage, assignDoctor, updateStatus } = require("../controllers/emergencyController");
router.get("/active", getActiveCases);
router.post("/register", registerCase);
router.patch("/:id/triage", setTriage);
router.patch("/:id/assign", assignDoctor);
router.patch("/:id/status", updateStatus);
module.exports = router;
