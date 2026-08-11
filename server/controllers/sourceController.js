const { MASTER_SOURCES } = require('../data/masterSources');

const getSources = async (req, res) => {
  try {
    const { tier } = req.query;
    let sources = MASTER_SOURCES;

    if (tier) {
      sources = sources.filter((s) => s.tier === parseInt(tier));
    }

    res.json({ success: true, count: sources.length, data: sources });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getSources };
