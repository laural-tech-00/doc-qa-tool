const express = require('express');
const { askLLM } = require('../services/llm');

const router = express.Router();

router.post('/', async (req, res) => {
  const { question, documentText } = req.body;

  if (!question || !documentText) {
    return res.status(400).json({ error: 'Missing question or document text' });
  }

  try {
    const answer = await askLLM(question, documentText);
    res.json({ answer });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'LLM request failed' });
  }
});

module.exports = router;
