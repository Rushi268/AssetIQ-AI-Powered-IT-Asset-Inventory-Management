// utils/generateToken.js
// Creates a signed JWT containing the user's id and role.
// Used by both register and login, so it lives in one place.

const jwt = require('jsonwebtoken');

const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '1h',
  });
};

module.exports = generateToken;
