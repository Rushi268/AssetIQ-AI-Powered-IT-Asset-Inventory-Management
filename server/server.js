// server.js
// Entry point of the backend. Only job: load env variables, connect to
// the database, then start the server using the app defined in app.js.

const dotenv = require('dotenv');
dotenv.config(); // load variables from .env into process.env

const connectDB = require('./config/db');
const app = require('./app');

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
