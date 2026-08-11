const SecurityAnomaly = require("../../models/SecurityAnomaly");
const AuditLog = require("../../models/AuditLog");

const checkForAnomalies = async (userId, userName, action, ipAddress) => {
  try {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    if (action === "VIEW_REPORT" || action === "VIEW_PATIENT") {
      const count = await AuditLog.countDocuments({ userId, action, createdAt: { $gte: oneHourAgo } });
      if (count > 50) {
        await SecurityAnomaly.create({ userId, userName, anomalyType: "MASS_ACCESS", severity: "HIGH", description: `User accessed ${count} records in the last hour`, ipAddress });
      }
    }
  } catch (err) {
    console.error("[AnomalyDetection] Error:", err.message);
  }
};

module.exports = { checkForAnomalies };
