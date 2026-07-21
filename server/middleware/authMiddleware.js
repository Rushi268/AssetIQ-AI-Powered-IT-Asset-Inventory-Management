// middleware/authMiddleware.js
// Two middlewares used together on protected routes:
//   protect    - checks the JWT is valid, attaches the user to req.user
//   adminOnly  - checks req.user's role is 'admin' (must run AFTER protect)

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Expected format: "Bearer <token>"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the logged-in user to the request (without the password)
    // so every controller after this can use req.user
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'User no longer exists' });
    }

    next(); // token is valid, continue to the actual route handler
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  res.status(403).json({ message: 'Access denied, admin only' });
};

module.exports = { protect, adminOnly };
