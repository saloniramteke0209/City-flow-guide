import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Users,
  User,
  MapPin,
  Phone,
  AlertTriangle,
  CheckCircle,
  Clock,
  Coffee,
  Moon,
  Sun,
  Activity,
  Briefcase,
  UserPlus
} from 'lucide-react';
import DashboardHeader from '../../components/DashboardHeader';

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const TeamStatus = () => {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: 'Raj Kumar',
      role: 'Traffic Controller',
      status: 'available',
      location: 'Kranti Chowk',
      currentAssignment: null,
      lastActive: new Date(),
      phone: '+91 9876543210',
      coordinates: [19.8762, 75.3433]
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Field Officer',
      status: 'on-incident',
      location: 'Jalna Road',
      currentAssignment: { type: 'Accident', location: 'Jalna Road Junction' },
      lastActive: new Date(),
      phone: '+91 9876543211',
      coordinates: [19.8762, 75.3433]
    },
    {
      id: 3,
      name: 'Amit Singh',
      role: 'Supervisor',
      status: 'available',
      location: 'Osmanpura',
      currentAssignment: null,
      lastActive: new Date(),
      phone: '+91 9876543212',
      coordinates: [19.8762, 75.3433]
    },
    {
      id: 4,
      name: 'Neha Patel',
      role: 'Traffic Controller',
      status: 'on-break',
      location: 'Cidco Junction',
      currentAssignment: null,
      lastActive: new Date(Date.now() - 15 * 60000),
      phone: '+91 9876543213',
      coordinates: [19.8762, 75.3433]
    },
    {
      id: 5,
      name: 'Rohan Verma',
      role: 'Field Officer',
      status: 'on-incident',
      location: 'MIDC Waluj',
      currentAssignment: { type: 'Roadblock', location: 'MIDC Main Gate' },
      lastActive: new Date(),
      phone: '+91 9876543214',
      coordinates: [19.8762, 75.3433]
    },
    {
      id: 6,
      name: 'Sunita Reddy',
      role: 'Traffic Controller',
      status: 'off-duty',
      location: 'Home',
      currentAssignment: null,
      lastActive: new Date(Date.now() - 2 * 3600000),
      phone: '+91 9876543215',
      coordinates: [19.8762, 75.3433]
    }
  ]);

  const [incidents] = useState([
    { id: 1, type: 'Accident', location: 'Jalna Road Junction', coordinates: [19.8762, 75.3433] },
    { id: 2, type: 'Roadblock', location: 'MIDC Main Gate', coordinates: [19.8762, 75.3433] },
    { id: 3, type: 'Breakdown', location: 'Garkheda Signal', coordinates: [19.8762, 75.3433] }
  ]);

  const [shifts] = useState([
    { name: 'Morning', time: '6AM-2PM', staff: 8, active: true },
    { name: 'Afternoon', time: '2PM-10PM', staff: 8, active: true },
    { name: 'Night', time: '10PM-6AM', staff: 4, active: false }
  ]);

  const stats = {
    total: staff.length,
    onDuty: staff.filter(s => s.status !== 'off-duty').length,
    onIncident: staff.filter(s => s.status === 'on-incident').length,
    offDuty: staff.filter(s => s.status === 'off-duty').length
  };

  useEffect(() => {
    initializeMap();
  }, []);

  const initializeMap = () => {
    if (!mapInstanceRef.current) {
      const map = L.map('team-map').setView([19.8762, 75.3433], 13);
      
      // Dark tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      mapInstanceRef.current = map;
      updateMapMarkers();
    }
  };

  const updateMapMarkers = () => {
    if (!mapInstanceRef.current) return;

    // Add staff markers
    staff.forEach(person => {
      const color = person.status === 'available' ? '#10b981' :
                    person.status === 'on-incident' ? '#dc2626' :
                    person.status === 'on-break' ? '#eab308' : '#6b7280';
      
      const icon = L.divIcon({
        html: `<div style="background: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
        iconSize: [12, 12],
        className: ''
      });

      L.marker(person.coordinates, { icon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`
          <div style="color: white; background: rgba(0,0,0,0.8); padding: 8px; border-radius: 4px;">
            <strong>${person.name}</strong><br>
            <small>${person.role}</small><br>
            <small>${person.status}</small>
          </div>
        `);
    });

    // Add incident markers
    incidents.forEach(incident => {
      const icon = L.divIcon({
        html: '<div style="background: #dc2626; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>',
        iconSize: [16, 16],
        className: ''
      });

      L.marker(incident.coordinates, { icon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`
          <div style="color: white; background: rgba(0,0,0,0.8); padding: 8px; border-radius: 4px;">
            <strong>${incident.type}</strong><br>
            <small>${incident.location}</small>
          </div>
        `);
    });

    // Draw lines between assigned staff and incidents
    staff.filter(s => s.status === 'on-incident').forEach(person => {
      if (person.currentAssignment) {
        const incident = incidents.find(i => 
          i.location.includes(person.currentAssignment.location.split(' ')[0])
        );
        if (incident) {
          L.polyline([person.coordinates, incident.coordinates], {
            color: '#06b6d4',
            weight: 2,
            opacity: 0.6,
            dashArray: '5, 10'
          }).addTo(mapInstanceRef.current);
        }
      }
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'available': return <CheckCircle className="text-green-400" size={16} />;
      case 'on-incident': return <AlertTriangle className="text-red-400" size={16} />;
      case 'on-break': return <Coffee className="text-yellow-400" size={16} />;
      case 'off-duty': return <Moon className="text-gray-400" size={16} />;
      default: return <Activity className="text-gray-400" size={16} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'text-green-400 bg-green-500/20';
      case 'on-incident': return 'text-red-400 bg-red-500/20';
      case 'on-break': return 'text-yellow-400 bg-yellow-500/20';
      case 'off-duty': return 'text-gray-400 bg-gray-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleAssignStaff = (staffId) => {
    console.log(`Assign staff ${staffId} to incident`);
    // In real implementation, this would open an incident selection modal
  };

  const handleContactStaff = (phone) => {
    console.log(`Contact staff at ${phone}`);
    // In real implementation, this could open a dialer or messaging app
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Dashboard Header */}
      <DashboardHeader role="management" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto p-6 pt-8">
        {/* Page Title Section */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-[32px] p-8 mb-8 shadow-2xl">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Users className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tight text-white mb-1">Traffic Staff</h1>
              <p className="text-purple-400/80 text-sm font-bold uppercase tracking-[0.3em]">Real-time Personnel Status</p>
            </div>
          </div>
        </div>

        {/* Top Summary Strip */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 mb-6">
          <div className="flex justify-around text-center">
            <div>
              <div className="text-2xl font-bold text-white flex items-center justify-center">
                <Users className="mr-2" size={24} />
                {stats.total}
              </div>
              <div className="text-white/70 text-sm">Total Staff</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400 flex items-center justify-center">
                <CheckCircle className="mr-2" size={24} />
                {stats.onDuty}
              </div>
              <div className="text-white/70 text-sm">On Duty</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400 flex items-center justify-center">
                <AlertTriangle className="mr-2" size={24} />
                {stats.onIncident}
              </div>
              <div className="text-white/70 text-sm">On Incident</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-400 flex items-center justify-center">
                <Moon className="mr-2" size={24} />
                {stats.offDuty}
              </div>
              <div className="text-white/70 text-sm">Off Duty</div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Side - Staff List */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <User className="mr-2" size={24} />
              Team Staff Name
            </h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {staff.map((person) => (
                <div key={person.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center border border-cyan-400/30">
                        <span className="text-cyan-400 font-bold">{getInitials(person.name)}</span>
                      </div>
                      
                      <div>
                        <div className="text-white font-medium">{person.name}</div>
                        <div className="text-white/70 text-sm">{person.role}</div>
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(person.status)}`}>
                          {getStatusIcon(person.status)}
                          <span className="ml-1">{person.status.charAt(0).toUpperCase() + person.status.slice(1).replace('-', ' ')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Current Assignment */}
                  {person.currentAssignment && (
                    <div className="mt-2 p-2 bg-red-500/10 rounded border border-red-500/30">
                      <div className="text-red-400 text-sm">
                        <AlertTriangle className="inline mr-1" size={14} />
                        {person.currentAssignment.type} at {person.currentAssignment.location}
                      </div>
                    </div>
                  )}

                  {/* Location and Time */}
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <div className="text-white/70 flex items-center">
                      <MapPin className="mr-1" size={14} />
                      {person.location}
                    </div>
                    <div className="text-white/50 flex items-center">
                      <Clock className="mr-1" size={14} />
                      {Math.floor((Date.now() - person.lastActive) / 60000)}m ago
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-3 flex space-x-2">
                    <button
                      onClick={() => handleAssignStaff(person.id)}
                      className="flex-1 px-3 py-1 bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 rounded text-sm hover:bg-cyan-500/30 transition-colors"
                    >
                      <UserPlus className="inline mr-1" size={14} />
                      Assign
                    </button>
                    <button
                      onClick={() => handleContactStaff(person.phone)}
                      className="flex-1 px-3 py-1 bg-white/10 border border-white/20 text-white rounded text-sm hover:bg-white/20 transition-colors"
                    >
                      <Phone className="inline mr-1" size={14} />
                      Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Live Assignment Map */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <MapPin className="mr-2" size={24} />
              Live Assignment Map
            </h3>
            <div id="team-map" className="w-full h-96 rounded-lg mb-4" />
            
            {/* Map Legend */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="text-white font-medium mb-2">Staff Status</h4>
                <div className="space-y-1">
                  <div className="flex items-center text-green-400">
                    <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                    Available
                  </div>
                  <div className="flex items-center text-red-400">
                    <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                    On Incident
                  </div>
                  <div className="flex items-center text-yellow-400">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                    On Break
                  </div>
                  <div className="flex items-center text-gray-400">
                    <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                    Off Duty
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-white font-medium mb-2">Incidents</h4>
                <div className="space-y-1">
                  <div className="flex items-center text-red-400">
                    <div className="w-4 h-4 bg-red-400 rounded-full mr-2"></div>
                    Active Incidents
                  </div>
                  <div className="flex items-center text-cyan-400">
                    <div className="w-8 h-0.5 bg-cyan-400 mr-2"></div>
                    Assignment Lines
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom - Shift Schedule Strip */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 mt-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <Briefcase className="mr-2" size={24} />
            Today's Shift Schedule
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {shifts.map((shift, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  shift.active
                    ? 'bg-cyan-500/10 border-cyan-400/30'
                    : 'bg-white/5 border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    {index === 0 && <Sun className="text-yellow-400 mr-2" size={20} />}
                    {index === 1 && <Activity className="text-cyan-400 mr-2" size={20} />}
                    {index === 2 && <Moon className="text-blue-400 mr-2" size={20} />}
                    <span className="text-white font-medium">{shift.name}</span>
                  </div>
                  {shift.active && (
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                <div className="text-white/70 text-sm">{shift.time}</div>
                <div className="text-cyan-400 font-bold mt-1">{shift.staff} staff</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamStatus;
