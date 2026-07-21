// app.js
// Sets up the Express app: middleware and routes.
// Does NOT start the server or connect to the database - that happens
// in server.js. Keeping this separate makes it easy to see all routes
// and middleware in one place.

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const path = require('path');

const app = express();

// ---- Middleware ----
app.use(helmet());             // sets safer HTTP headers by default
app.use(cors());               // allows the React app to call this API
app.use(express.json());       // lets us read JSON data from req.body

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));      // logs each request to the console
}

// Serves uploaded asset images/invoices, e.g. /uploads/171234-photo.png
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---- Routes ----
app.get('/api/health', (req, res) => {
  res.json({ message: 'API is running' });
});

// Feature routes are added here as we build each phase, for example:
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/assets', require('./routes/assetRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/requests', require('./routes/requestRoutes'));
app.use('/api/tickets', require('./routes/ticketRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

module.exports = app;
