// routes/requestRoutes.js

const express = require('express');
const router = express.Router();

const {
  createRequest,
  getMyRequests,
  getAllRequests,
  approveRequest,
  rejectRequest,
} = require('../controllers/requestController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Employee routes
router.post('/', protect, createRequest);
router.get('/my', protect, getMyRequests);

// Admin routes
router.get('/', protect, adminOnly, getAllRequests);
router.put('/:id/approve', protect, adminOnly, approveRequest);
router.put('/:id/reject', protect, adminOnly, rejectRequest);

module.exports = router;
