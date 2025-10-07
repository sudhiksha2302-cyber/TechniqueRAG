const express = require('express');
const router = express.Router();
const { analyzeText } = require('../controllers/analyzeController');
const { protect } = require('../middleware/authMiddleware');

// Protected analyze endpoint
router.post('/', protect, analyzeText);

module.exports = router;
