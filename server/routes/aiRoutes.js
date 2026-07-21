// routes/aiRoutes.js

const express = require('express');
const router = express.Router();

const { generateReport } = require('../controllers/aiController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/report', protect, adminOnly, generateReport);

module.exports = router;
