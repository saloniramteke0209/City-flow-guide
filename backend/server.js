import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import { getSignals, getZones, toggleSignal, activatePriority, getSignalLog, getIncidents, resolveIncident, getPrediction, getSimulation } from './routes/management.js';
import { signals, signalLog, incidents } from './mockData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175'
  ],
  credentials: true
}));
app.use(bodyParser.json());
app.use(express.json());

// Authentication routes
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Mock authentication - accept any credentials for demo
    if (email && password) {
      const token = 'mock-jwt-token-' + Date.now();
      const user = {
        id: role === 'management' ? 'admin-001' : 'user-001',
        email: email,
        role: role || 'user',
        name: role === 'management' ? 'Admin User' : 'Commuter User'
      };
      // Return format matching frontend expectations
      res.json({
        success: true,
        token: token,
        user: user,
        message: 'Login successful'
      });
    } else {
      res.status(400).json({ success: false, error: 'Email and password required' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

app.post('/api/management-system/login', (req, res) => {
  try {
    const { email, password } = req.body;

    // Mock management authentication
    if (email && password) {
      const token = 'mock-admin-token-' + Date.now();
      const admin = {
        id: 'admin-001',
        email: email,
        role: 'management',
        name: 'Traffic Administrator'
      };
      // Return format matching frontend expectations
      res.json({
        success: true,
        token: token,
        admin: admin,
        message: 'Management login successful'
      });
    } else {
      res.status(400).json({ success: false, error: 'Email and password required' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Management login failed' });
  }
});

// Management routes
app.get('/api/management/stats', (req, res) => {
  try {
    const stats = {
      vehiclesActive: Math.floor(Math.random() * 500) + 1000,
      congestionZones: Math.floor(Math.random() * 4) + 2,
      signalsNormal: signals.filter(s => s.active).length,
      totalSignals: signals.length,
      incidents: incidents.filter(i => i.status === 'active').length,
      lastUpdated: new Date().toISOString()
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

app.get('/api/management/zones', getZones);
app.get('/api/management/signals', getSignals);
app.post('/api/management/signals/:id/toggle', toggleSignal);
app.post('/api/management/signals/:id/priority', activatePriority);
app.get('/api/management/signal-log', getSignalLog);
app.get('/api/management/incidents', getIncidents);
app.post('/api/management/incidents/:id/resolve', resolveIncident);
app.get('/api/management/prediction', getPrediction);
app.get('/api/management/simulation', getSimulation);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚦 Traffic Management Backend running on port ${PORT}`);
  console.log(`📊 API available at: http://localhost:${PORT}/api`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});
