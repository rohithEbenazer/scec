const { generateGroundedAnswer } = require('../services/ragService');

const explainQuery = async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Query string is required.' });
    }

    const ragResult = await generateGroundedAnswer(query);
    res.json({ success: true, data: ragResult });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { explainQuery };
