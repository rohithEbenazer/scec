const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const EmergencyCase = require("../models/EmergencyCase");
const Bed = require("../models/Bed");
const CriticalAlert = require("../models/CriticalAlert");
const MedicalReport = require("../models/MedicalReport");
const NursingTask = require("../models/NursingTask");
const BloodUnit = require("../models/BloodUnit");
const PharmacyInventory = require("../models/PharmacyInventory");

const getLiveStats = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const [totalPatients, todayAppointments, emergencyActive, beds, criticalAlerts, pendingReports, pendingTasks, lowBloodUnits] = await Promise.all([
      Patient.countDocuments(),
      Appointment.countDocuments({ appointmentDate: today }),
      EmergencyCase.countDocuments({ status: { $nin: ["DISCHARGED","TRANSFERRED","DECEASED"] } }),
      Bed.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      CriticalAlert.countDocuments({ status: "ACTIVE" }),
      MedicalReport.countDocuments({ verificationStatus: { $in: ["PENDING","PROCESSING"] } }),
      NursingTask.countDocuments({ status: "PENDING" }),
      BloodUnit.countDocuments({ status: "AVAILABLE" })
    ]);

    const bedSummary = { total: 0, available: 0, occupied: 0 };
    beds.forEach(b => { bedSummary.total += b.count; if (b._id === "AVAILABLE") bedSummary.available = b.count; if (b._id === "OCCUPIED") bedSummary.occupied = b.count; });
    const occupancyPct = bedSummary.total ? Math.round((bedSummary.occupied / bedSummary.total) * 100) : 0;

    res.json({ success: true, data: {
      timestamp: new Date().toISOString(),
      patients: { total: totalPatients },
      appointments: { today: todayAppointments },
      emergency: { active: emergencyActive },
      beds: { ...bedSummary, occupancyPct },
      alerts: { critical: criticalAlerts },
      reports: { pending: pendingReports },
      nursing: { pendingTasks },
      bloodBank: { availableUnits: lowBloodUnits }
    }});
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getLiveStats };
