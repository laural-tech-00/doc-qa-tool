const express = require('express');
const multer = require('multer');
const { parseDocument } = require('../services/parser');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    console.log('File received:', req.file);
    const text = await parseDocument(req.file);
    console.log('Parsed text length:', text.length);
    res.json({ text });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Failed to parse document' });
  }
});

module.exports = router;