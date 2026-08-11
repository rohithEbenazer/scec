const NursingTask = require("../models/NursingTask");
const EMREncounter = require("../models/EMREncounter");

const getTasks = async (req, res) => {
  try {
    const { ward, status, priority } = req.query;
    const query = {};
    if (ward) query.ward = ward;
    if (status) query.status = status;
    if (priority) query.priority = priority;
    const tasks = await NursingTask.find(query).sort({ priority: 1, dueAt: 1 }).lean();
    res.json({ success: true, data: tasks, count: tasks.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createTask = async (req, res) => {
  try {
    const task = new NursingTask(req.body);
    await task.save();
    res.status(201).json({ success: true, data: task });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const completeTask = async (req, res) => {
  try {
    const task = await NursingTask.findByIdAndUpdate(req.params.id, { status: "COMPLETED", completedAt: new Date(), completedBy: req.body.completedBy || "Nurse" }, { new: true });
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    res.json({ success: true, data: task });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const recordVitals = async (req, res) => {
  try {
    const { mrn } = req.params;
    const { bloodPressure, pulseRate, temperatureF, spO2, weightKg, respiratoryRate } = req.body;
    const encounter = await EMREncounter.findOne({ patientMrn: mrn }).sort({ createdAt: -1 });
    if (encounter) {
      encounter.vitals = { bloodPressure, pulseRate, temperatureF, spO2, weightKg };
      await encounter.save();
    }
    res.json({ success: true, data: { mrn, vitals: req.body, recordedAt: new Date().toISOString() } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getTasks, createTask, completeTask, recordVitals };
