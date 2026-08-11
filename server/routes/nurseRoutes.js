const express = require("express");
const router = express.Router();
const { getTasks, createTask, completeTask, recordVitals } = require("../controllers/nurseController");
router.get("/tasks", getTasks);
router.post("/tasks", createTask);
router.patch("/tasks/:id/complete", completeTask);
router.post("/vitals/:mrn", recordVitals);
module.exports = router;
