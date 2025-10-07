const { callCtiBert } = require('../services/ctibertService');

exports.analyzeText = async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: 'Provide "text" in request body' });

  try {
    const hfResp = await callCtiBert(text);
    res.json(hfResp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error analyzing text', detail: err.message || err });
  }
};
