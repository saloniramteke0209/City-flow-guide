// Mock data for traffic management system

export let signals = [
  { id: 'SIG-001', name: 'Main St & 5th Ave', location: 'Main St & 5th Ave', active: true, mode: 'auto', status: 'active' },
  { id: 'SIG-002', name: 'Highway 101 Exit', location: 'Highway 101 Exit', active: true, mode: 'auto', status: 'active' },
  { id: 'SIG-003', name: 'Downtown Plaza', location: 'Downtown Plaza', active: false, mode: 'manual', status: 'disabled' },
  { id: 'SIG-004', name: 'Airport Access', location: 'Airport Access', active: true, mode: 'auto', status: 'active' },
  { id: 'SIG-005', name: 'Industrial Zone', location: 'Industrial Zone', active: true, mode: 'auto', status: 'active' },
  { id: 'SIG-006', name: 'Shopping District', location: 'Shopping District', active: true, mode: 'auto', status: 'active' },
  { id: 'SIG-007', name: 'University Campus', location: 'University Campus', active: false, mode: 'manual', status: 'disabled' },
  { id: 'SIG-008', name: 'Hospital Entrance', location: 'Hospital Entrance', active: true, mode: 'priority', status: 'active' }
];

export let signalLog = [
  { signalId: 'SIG-003', action: 'Disabled', admin: 'Sarah Chen', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString() },
  { signalId: 'SIG-001', action: 'Priority Mode', admin: 'Mike Johnson', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
  { signalId: 'SIG-002', action: 'Manual Override', admin: 'Sarah Chen', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { signalId: 'SIG-004', action: 'Emergency Mode', admin: 'Mike Johnson', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() }
];

export let incidents = [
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
  },
  {
    id: 3,
    title: 'Traffic signal malfunction',
    location: 'Elm Street & Oak Avenue',
    severity: 'low',
    status: 'unresolved',
    time: '8:45 AM',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
  }
];
