// routes/ticketRoutes.js

const express = require('express');
const router = express.Router();

const {
  createTicket,
  getMyTickets,
  getAllTickets,
  updateTicketStatus,
} = require('../controllers/ticketController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Employee routes
router.post('/', protect, createTicket);
router.get('/my', protect, getMyTickets);

// Admin routes
router.get('/', protect, adminOnly, getAllTickets);
router.put('/:id', protect, adminOnly, updateTicketStatus);

module.exports = router;
