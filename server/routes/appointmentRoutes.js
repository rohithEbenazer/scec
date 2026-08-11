const express = require("express");
const router = express.Router();
const { getQueue, bookAppointment, updateStatus, getDoctorAvailability } = require("../controllers/appointmentController");
router.get("/queue/:date/:department", getQueue);
router.get("/availability", getDoctorAvailability);
router.post("/", bookAppointment);
router.patch("/:id/status", updateStatus);
module.exports = router;
