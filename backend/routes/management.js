import express from 'express';
import { signals, signalLog, incidents } from '../mockData.js';
const router = express.Router();

// Get all signals
export const getSignals = (req, res) => {
  try {
    res.json(signals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch signals' });
  }
};

// Get zones data
export const getZones = (req, res) => {
  try {
    const zones = [
      { id: 'A1', name: 'North District', congestion: Math.floor(Math.random() * 40) + 10 },
      { id: 'A2', name: 'Central Hub', congestion: Math.floor(Math.random() * 40) + 40 },
      { id: 'B1', name: 'East Zone', congestion: Math.floor(Math.random() * 30) + 60 },
      { id: 'B2', name: 'West Sector', congestion: Math.floor(Math.random() * 40) + 20 },
      { id: 'C1', name: 'South Area', congestion: Math.floor(Math.random() * 30) + 15 },
      { id: 'C2', name: 'Industrial Park', congestion: Math.floor(Math.random() * 40) + 50 }
    ];

    res.json(zones);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch zones' });
  }
};

// Toggle signal
export const toggleSignal = (req, res) => {
  try {
    const { id } = req.params;
    const signalIndex = signals.findIndex(s => s.id === parseInt(id));

    if (signalIndex === -1) {
      return res.status(404).json({ error: 'Signal not found' });
    }

    const previousStatus = signals[signalIndex].status;
    signals[signalIndex].status = previousStatus === 'active' ? 'disabled' : 'active';
    signals[signalIndex].lastChanged = new Date().toISOString();
    signals[signalIndex].changedBy = 'Admin';

    // Add to log
    signalLog.unshift({
      signalId: signals[signalIndex].id,
      signalName: signals[signalIndex].name,
      action: signals[signalIndex].status === 'active' ? 'Enabled' : 'Disabled',
      admin: 'Admin',
      timestamp: new Date().toISOString(),
      details: `Signal ${signals[signalIndex].status} by admin`
    });

    // Keep only last 10 entries
    signalLog.splice(10);

    res.json({
      success: true,
      message: `Signal ${id} ${signals[signalIndex].status} successfully`,
      signal: signals[signalIndex]
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle signal' });
  }
};

// Activate priority mode
export const activatePriority = (req, res) => {
  try {
    const { id } = req.params;
    const signalIndex = signals.findIndex(s => s.id === parseInt(id));

    if (signalIndex === -1) {
      return res.status(404).json({ error: 'Signal not found' });
    }

    signals[signalIndex].priorityMode = true;
    signals[signalIndex].lastChanged = new Date().toISOString();
    signals[signalIndex].changedBy = 'Admin';

    // Add to log
    signalLog.unshift({
      signalId: signals[signalIndex].id,
      signalName: signals[signalIndex].name,
      action: 'Priority Mode',
      admin: 'Admin',
      timestamp: new Date().toISOString(),
      details: 'Priority mode activated'
    });

    // Keep only last 10 entries
    signalLog.splice(10);

    res.json({
      success: true,
      message: `Priority mode activated for signal ${id}`,
      signal: signals[signalIndex]
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to activate priority mode' });
  }
};

// Get signal log
export const getSignalLog = (req, res) => {
  try {
    res.json(signalLog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch signal log' });
  }
};

// Get incidents
export const getIncidents = (req, res) => {
  try {
    // Sort by timestamp (newest first) and by status (unresolved first)
    const sortedIncidents = incidents.sort((a, b) => {
      // First sort by status (unresolved first)
      if (a.status === 'unresolved' && b.status !== 'unresolved') return -1;
      if (a.status !== 'unresolved' && b.status === 'unresolved') return 1;

      // Then by timestamp (newest first)
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
    res.json(sortedIncidents);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch incidents' });
  }
};

// Resolve incident
export const resolveIncident = (req, res) => {
  try {
    const { id } = req.params;
    const incidentIndex = incidents.findIndex(i => i.id === parseInt(id));

    if (incidentIndex === -1) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    incidents[incidentIndex].status = 'resolved';
    incidents[incidentIndex].resolvedAt = new Date().toISOString();

    res.json({
      success: true,
      message: 'Incident resolved successfully',
      incident: incidents[incidentIndex]
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to resolve incident' });
  }
};

// Get prediction
export const getPrediction = (req, res) => {
  try {
    const predictions = [
      {
        zone: 'A1',
        current: 25,
        predicted: 45,
        time: '2 hours',
        confidence: 85
      },
      {
        zone: 'B1',
        current: 68,
        predicted: 75,
        time: '1 hour',
        confidence: 92
      },
      {
        zone: 'C2',
        current: 52,
        predicted: 38,
        time: '3 hours',
        confidence: 78
      }
    ];

    res.json(predictions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch predictions' });
  }
};

// Get simulation data
export const getSimulation = (req, res) => {
  try {
    const currentTime = new Date();
    const hour = currentTime.getHours();
    const isPeakHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);

    // Generate realistic vehicle count
    const baseCount = isPeakHour ? 150 : 80;
    const vehicleCount = baseCount + Math.floor(Math.random() * 50) - 25;

    // Generate congestion level based on vehicle count
    let congestionLevel, trend;
    if (vehicleCount < 100) {
      congestionLevel = Math.floor(Math.random() * 30) + 10; // 10-40%
      trend = 'decreasing';
    } else if (vehicleCount < 150) {
      congestionLevel = Math.floor(Math.random() * 30) + 40; // 40-70%
      trend = Math.random() > 0.5 ? 'stable' : 'increasing';
    } else {
      congestionLevel = Math.floor(Math.random() * 25) + 55; // 55-80%
      trend = 'increasing';
    }

    res.json({
      vehicleCount,
      congestionLevel,
      timestamp: currentTime.toISOString(),
      isPeakHour,
      trend
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch simulation data' });
  }
};

// Management specific endpoints
router.get('/stats', (req, res) => {
  try {
    const stats = {
      vehiclesActive: Math.floor(Math.random() * 200) + 100,
      congestionZones: Math.floor(Math.random() * 3) + 1,
      signalsNormal: Math.floor(Math.random() * 5) + 3,
      totalSignals: 8,
      incidents: Math.floor(Math.random() * 3) + 1
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/zones', getZones);
router.get('/signals', getSignals);
router.put('/signals/:id/toggle', toggleSignal);
router.post('/signals/:id/priority', activatePriority);
router.get('/signals/log', getSignalLog);
router.get('/incidents', getIncidents);
router.put('/incidents/:id/resolve', resolveIncident);
router.get('/prediction', getPrediction);
router.get('/simulation', getSimulation);

export default router;
