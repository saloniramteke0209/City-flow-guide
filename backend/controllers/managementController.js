// Mock data storage
let signals = [
  { id: 'SIG-001', location: 'Main St & 5th Ave', active: true, mode: 'auto' },
  { id: 'SIG-002', location: 'Highway 101 Exit', active: true, mode: 'auto' },
  { id: 'SIG-003', location: 'Downtown Plaza', active: false, mode: 'manual' },
  { id: 'SIG-004', location: 'Airport Access', active: true, mode: 'auto' },
  { id: 'SIG-005', location: 'Industrial Zone', active: true, mode: 'auto' },
  { id: 'SIG-006', location: 'Shopping District', active: true, mode: 'auto' },
  { id: 'SIG-007', location: 'University Campus', active: false, mode: 'manual' },
  { id: 'SIG-008', location: 'Hospital Entrance', active: true, mode: 'priority' }
];

let signalLog = [
  { signalId: 'SIG-003', action: 'Disabled', admin: 'Sarah Chen', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString() },
  { signalId: 'SIG-001', action: 'Priority Mode', admin: 'Mike Johnson', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
  { signalId: 'SIG-002', action: 'Manual Override', admin: 'Sarah Chen', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { signalId: 'SIG-004', action: 'Emergency Mode', admin: 'Mike Johnson', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() }
];

let incidents = [
  {
    id: 1,
    title: 'Multi-vehicle collision',
    location: 'Highway 101 - Mile 42',
    severity: 'high',
    status: 'active',
    time: '10:30 AM',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    title: 'Road construction work',
    location: 'Main Street - Downtown',
    severity: 'medium',
    status: 'active',
    time: '9:15 AM',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  }
];

// Get management stats
exports.getStats = (req, res) => {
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
};

// Get zones data
exports.getZones = (req, res) => {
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

const { signals, signalLog } = require('../mockData');

// Get all signals
exports.getSignals = (req, res) => {
  try {
    res.json(signals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch signals' });
  }
};

// Toggle signal
exports.toggleSignal = (req, res) => {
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
exports.activatePriority = (req, res) => {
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
exports.getSignalLog = (req, res) => {
  try {
    const { signalLog } = require('../mockData');
    res.json(signalLog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch signal log' });
  }
};

// Get incidents
exports.getIncidents = (req, res) => {
  try {
    const { incidents } = require('../mockData');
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
exports.resolveIncident = (req, res) => {
  try {
    const { id } = req.params;
    const { incidents } = require('../mockData');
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

// Get AI prediction
exports.getPrediction = (req, res) => {
  try {
    const prediction = {
      '30min': Math.floor(Math.random() * 30) + 40, // 40-70%
      '60min': Math.floor(Math.random() * 40) + 50, // 50-90%
      confidence: 0.85,
      factors: ['Historical traffic patterns', 'Weather conditions', 'Event schedules'],
      recommendation: 'Expect moderate to heavy congestion during evening rush hours'
    };

    res.json(prediction);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch prediction' });
  }
};

// Get simulation data
exports.getSimulation = (req, res) => {
  try {
    // Simulate slight random changes to mock live data
    const baseVehicleCount = 1240;
    const baseCongestionLevel = 67;
    
    // Add random variations
    const vehicleVariation = Math.floor(Math.random() * 100) - 50; // -50 to +50
    const congestionVariation = Math.floor(Math.random() * 20) - 10; // -10 to +10
    
    // Determine if current time is peak hour
    const currentHour = new Date().getHours();
    const isPeakHour = (currentHour >= 7 && currentHour <= 9) || (currentHour >= 17 && currentHour <= 19);
    
    // Determine trend based on time and random factors
    let trend = 'stable';
    const trendRandom = Math.random();
    if (isPeakHour && (currentHour >= 7 && currentHour <= 8 || currentHour >= 17 && currentHour <= 18)) {
      trend = 'increasing';
    } else if (isPeakHour && (currentHour >= 8 && currentHour <= 9 || currentHour >= 18 && currentHour <= 19)) {
      trend = 'decreasing';
    } else if (trendRandom < 0.3) {
      trend = 'increasing';
    } else if (trendRandom > 0.7) {
      trend = 'decreasing';
    }

    const simulationData = {
      vehicleCount: Math.max(800, Math.min(2000, baseVehicleCount + vehicleVariation)),
      congestionLevel: Math.max(0, Math.min(100, baseCongestionLevel + congestionVariation)),
      timestamp: new Date().toISOString(),
      isPeakHour,
      trend
    };

    res.json(simulationData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch simulation data' });
  }
};
