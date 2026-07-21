// routes/userRoutes.js
// All routes here are admin-only - employees don't manage other users.

const express = require('express');
const router = express.Router();

const { getUsers, getUserById, updateUser } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, getUsers);
router.get('/:id', protect, adminOnly, getUserById);
router.put('/:id', protect, adminOnly, updateUser);

module.exports = router;
