// EduTrack API - Express app (placeholder v1.0)
// The app is built here and started in index.js, so Jest can test it
// without opening a real network port.
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const portfolioRoutes = require('./routes/portfolio');
const assessmentRoutes = require('./routes/assessment');

const app = express();

app.use(cors());
app.use(express.json());

// Health check: used by the Jest test and the CI pipeline.
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', app: 'EduTrack API', version: '1.0.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/assessments', assessmentRoutes);

// Anything else returns 404 as JSON.
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

module.exports = app;
