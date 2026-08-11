const { MASTER_PANELS } = require('../data/masterPanels');
const { MASTER_TESTS } = require('../data/masterTests');

const getPanels = async (req, res) => {
  try {
    res.json({ success: true, count: MASTER_PANELS.length, data: MASTER_PANELS });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getPanelBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const panel = MASTER_PANELS.find((p) => p.slug === slug || p.slug.includes(slug));

    if (!panel) {
      return res.status(404).json({ success: false, message: `Panel '${slug}' not found.` });
    }

    const includedTests = panel.includedTestSlugs
      .map((s) => MASTER_TESTS.find((t) => t.slug === s || t.slug.includes(s)))
      .filter(Boolean);

    res.json({ success: true, data: { ...panel, includedTests } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getPanels, getPanelBySlug };
