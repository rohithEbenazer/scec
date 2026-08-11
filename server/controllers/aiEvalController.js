const AICallLog = require("../models/AICallLog");

const getStats = async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const since = new Date(Date.now() - Number(days) * 86400000);
    const logs = await AICallLog.find({ createdAt: { $gte: since } }).lean();
    if (logs.length === 0) return res.json({ success: true, data: { totalCalls: 0, message: "No AI calls logged yet. AI calls are logged when Gemini API is used.", since } });

    const byEngine = {};
    const byFeature = {};
    let totalLatency = 0; let totalTokens = 0; let errorCount = 0; let overrideCount = 0;

    for (const log of logs) {
      if (!byEngine[log.engine]) byEngine[log.engine] = { calls: 0, errors: 0, avgLatencyMs: 0, totalLatency: 0, overrides: 0 };
      byEngine[log.engine].calls++;
      if (log.errorOccurred) { byEngine[log.engine].errors++; errorCount++; }
      if (log.doctorOverrode) { byEngine[log.engine].overrides++; overrideCount++; }
      byEngine[log.engine].totalLatency += (log.latencyMs || 0);
      byEngine[log.engine].avgLatencyMs = Math.round(byEngine[log.engine].totalLatency / byEngine[log.engine].calls);

      if (!byFeature[log.feature]) byFeature[log.feature] = 0;
      byFeature[log.feature]++;

      totalLatency += (log.latencyMs || 0);
      totalTokens += (log.promptTokens || 0) + (log.completionTokens || 0);
    }

    res.json({ success: true, data: {
      since, totalCalls: logs.length, errorRate: ((errorCount / logs.length) * 100).toFixed(1) + "%",
      doctorOverrideRate: ((overrideCount / logs.length) * 100).toFixed(1) + "%",
      avgLatencyMs: Math.round(totalLatency / logs.length),
      totalTokensUsed: totalTokens,
      byEngine, byFeature,
      recentLogs: logs.slice(-10).reverse()
    }});
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getLogs = async (req, res) => {
  try {
    const { engine, feature, limit = 50 } = req.query;
    const query = {};
    if (engine) query.engine = engine;
    if (feature) query.feature = feature;
    const logs = await AICallLog.find(query).sort({ createdAt: -1 }).limit(Number(limit)).lean();
    res.json({ success: true, data: logs, count: logs.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const logCall = async (req, res) => {
  try {
    const log = new AICallLog(req.body);
    await log.save();
    res.status(201).json({ success: true, data: log });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getStats, getLogs, logCall };
