// ============================================================
// server.js - Climate Smart AI Backend Server
// Main entry point for the Express.js API server
// ============================================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const weatherRoutes = require('./routes/weatherRoutes');
const treeRoutes = require('./routes/treeRoutes');
const carbonRoutes = require('./routes/carbonRoutes');
const soilRoutes = require('./routes/soil');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  const ts = new Date().toISOString();
  console.log('[' + ts + '] ' + req.method + ' ' + req.path);
  next();
});

// API Routes
app.use('/api/weather', weatherRoutes);
app.use('/api/tree', treeRoutes);
app.use('/api/carbon', carbonRoutes);
app.use('/api/soil', soilRoutes);

// Convenience aliases matching the spec
app.post('/api/recommend', (req, res) => {
  const { recommend } = require('./controllers/treeController');
  recommend(req, res);
});
app.post('/api/predict', (req, res) => {
  const { predict } = require('./controllers/treeController');
  predict(req, res);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0', name: 'Climate Smart AI API' });
});

// Start server
app.listen(PORT, () => {
  console.log('');
  console.log('  Climate Smart AI - Backend Server');
  console.log('  =====================================');
  console.log('  Server running on http://localhost:' + PORT);
  console.log('  API endpoints:');
  console.log('     GET  /api/weather?city=Chennai');
  console.log('     POST /api/recommend');
  console.log('     POST /api/predict');
  console.log('     POST /api/soil/predict');
  console.log('     POST /api/carbon/calculate');
  console.log('     POST /api/carbon/tree');
  console.log('     GET  /api/carbon/trees');
  console.log('     GET  /api/carbon/impact');
  console.log('     GET  /api/carbon/analytics');
  console.log('     GET  /api/carbon/climate-risk');
  console.log('  =====================================');
  console.log('');
});