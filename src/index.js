// api/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('../db'); // adjust path if needed

// Routes
const authRoutes = require('../routes/auth');
const employeeRoutes = require('../routes/employees');
const teamRoutes = require('../routes/teams');
const logRoutes = require('../routes/logs');

const app = express();

// ---------------------------
// Middleware
// ---------------------------
app.use(cors({ origin: '*' })); // allow all origins or restrict to frontend URL
app.use(express.json());

// ---------------------------
// Database Check
// ---------------------------
db.sequelize.authenticate()
  .then(() => console.log('Database connection established successfully.'))
  .catch(err => console.error('Database connection failed ->', err.message));

// ---------------------------
// Routes
// ---------------------------
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/logs', logRoutes);

// Health route
app.get('/', (req, res) => {
  res.send('HRMS Backend API is running successfully!');
});

// ---------------------------
// Export as Vercel Serverless Function
// ---------------------------
module.exports = app;
module.exports.default = (req, res) => app(req, res);
