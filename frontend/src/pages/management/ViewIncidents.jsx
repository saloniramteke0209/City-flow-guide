import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  Search,
  Filter,
  Clock,
  AlertTriangle,
  CheckCircle,
  Eye,
  X,
  ChevronDown,
  TrendingUp,
  Users,
  Activity,
  Download,
  Edit,
  Bell,
  RotateCcw
} from 'lucide-react';

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const ViewIncidents = () => {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const heatmapLayerRef = useRef(null);

  const [incidents, setIncidents] = useState([]);
  const [filteredIncidents, setFilteredIncidents] = useState([]);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Latest');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    critical: 0,
    moderate: 0,
    minor: 0,
    resolved: 0
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [laneStatus, setLaneStatus] = useState({
    lane1: { status: 'clear', speed: 60, vehicles: 5 },
    lane2: { status: 'clear', speed: 60, vehicles: 5 },
    lane3: { status: 'clear', speed: 60, vehicles: 5 },
    lane4: { status: 'clear', speed: 60, vehicles: 5 }
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Update lane status based on selected incident
  useEffect(() => {
    if (selectedIncident) {
      const newLaneStatus = { ...laneStatus };
      // Simulate lane status based on incident severity
      Object.keys(newLaneStatus).forEach((lane, index) => {
        if (selectedIncident.severity === 'Critical') {
          newLaneStatus[lane] = { status: 'blocked', speed: 0, vehicles: 0 };
        } else if (selectedIncident.severity === 'Moderate') {
          newLaneStatus[lane] = { status: index < 2 ? 'slow' : 'clear', speed: index < 2 ? 20 : 60, vehicles: index < 2 ? 2 : 5 };
        } else {
          newLaneStatus[lane] = { status: 'clear', speed: 60, vehicles: 5 };
        }
      });
      setLaneStatus(newLaneStatus);
    }
  }, [selectedIncident]);

  // Severity colors
  const severityColors = {
    Critical: '#dc2626',
    Moderate: '#eab308',
    Minor: '#10b981'
  };

  // Fetch incidents
  useEffect(() => {
    fetchIncidents();
    const interval = setInterval(fetchIncidents, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Filter and sort incidents
  useEffect(() => {
    let filtered = [...incidents];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(incident =>
        incident.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply severity filter
    if (severityFilter !== 'All') {
      filtered = filtered.filter(incident => incident.severity === severityFilter);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'Latest':
          return new Date(b.reportedAt) - new Date(a.reportedAt);
        case 'Oldest':
          return new Date(a.reportedAt) - new Date(b.reportedAt);
        case 'Severity':
          const severityOrder = { Critical: 3, Moderate: 2, Minor: 1 };
          return severityOrder[b.severity] - severityOrder[a.severity];
        default:
          return 0;
      }
    });

    setFilteredIncidents(filtered);
  }, [incidents, searchTerm, severityFilter, sortBy]);

  const fetchIncidents = async () => {
    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('managementToken');
      
      const response = await fetch(`${API_BASE}/api/incidents`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        const incidentsData = data.data || data;
        setIncidents(incidentsData);
        updateStats(incidentsData);
        updateMap(incidentsData);
      }
    } catch (error) {
      console.error('Error fetching incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (incidentsData) => {
    const newStats = {
      critical: incidentsData.filter(i => i.severity === 'Critical').length,
      moderate: incidentsData.filter(i => i.severity === 'Moderate').length,
      minor: incidentsData.filter(i => i.severity === 'Minor').length,
      resolved: incidentsData.filter(i => i.status === 'Resolved').length
    };
    setStats(newStats);
  };

  // Initialize map
  useEffect(() => {
    if (!mapInstanceRef.current) {
      const map = L.map('incidents-map').setView([18.5204, 73.8567], 13);
      
      // Dark tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      mapInstanceRef.current = map;
    }
  }, []);

  // Update map with incidents
  const updateMap = (incidentsData) => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current.removeLayer(marker);
    });
    markersRef.current = [];

    // Add incident markers
    incidentsData.forEach(incident => {
      if (incident.coordinates && incident.coordinates.length === 2) {
        const color = severityColors[incident.severity];
        const icon = L.divIcon({
          html: `<div style="background: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
          iconSize: [16, 16],
          className: ''
        });

        const marker = L.marker(incident.coordinates, { icon })
          .addTo(mapInstanceRef.current)
          .bindPopup(`
            <div style="color: white; background: rgba(0,0,0,0.8); padding: 8px; border-radius: 4px; min-width: 200px;">
              <strong>${incident.type}</strong><br>
              <small>${incident.location}</small><br>
              <span style="color: ${color};">● ${incident.severity}</span><br>
              <button onclick="window.viewIncidentDetail('${incident.id}')" style="background: #06b6d4; color: white; border: none; padding: 4px 8px; border-radius: 4px; margin-top: 4px; cursor: pointer;">
                View Full Details
              </button>
            </div>
          `);

        marker.on('click', () => {
          window.viewIncidentDetail = (id) => {
            const incident = incidentsData.find(i => i.id == id);
            if (incident) {
              setSelectedIncident(incident);
              setShowModal(true);
            }
          };
        });

        markersRef.current.push(marker);
      }
    });
  };

  const handleResolveIncident = async (incidentId) => {
    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('managementToken');
      
      await fetch(`${API_BASE}/api/incidents/${incidentId}/resolve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      // Update local state
      setIncidents(prev => prev.map(incident => 
        incident.id === incidentId 
          ? { ...incident, status: 'Resolved', resolvedAt: new Date().toISOString() }
          : incident
      ));
      
      if (selectedIncident?.id === incidentId) {
        setSelectedIncident(prev => ({ ...prev, status: 'Resolved', resolvedAt: new Date().toISOString() }));
      }
    } catch (error) {
      console.error('Error resolving incident:', error);
    }
  };

  const getTimeAgo = (timestamp) => {
    const diff = Date.now() - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'Critical': return '🔴';
      case 'Moderate': return '🟡';
      case 'Minor': return '🟢';
      default: return '⚪';
    }
  };

  const getLaneColor = (status) => {
    switch (status) {
      case 'blocked': return 'bg-red-500';
      case 'slow': return 'bg-yellow-500';
      case 'clear': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getLaneStatusIcon = (status) => {
    switch (status) {
      case 'blocked': return '🔴';
      case 'slow': return '🟡';
      case 'clear': return '🟢';
      default: return '⚪';
    }
  };

  const LaneSimulation = ({ lanes, currentTime }) => {
    return (
      <div className="space-y-3">
        {Object.entries(lanes).map(([laneId, lane], index) => (
          <div key={laneId} className="relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white text-sm font-medium">
                Lane {index + 1} {getLaneStatusIcon(lane.status)} | Speed: {lane.speed} km/h | {lane.status.charAt(0).toUpperCase() + lane.status.slice(1)} | {currentTime.toLocaleTimeString()}
              </span>
            </div>
            <div className="relative h-8 bg-gray-800 rounded-lg overflow-hidden">
              {/* Road background */}
              <div className={`absolute inset-0 ${getLaneColor(lane.status)} opacity-30`}></div>
              
              {/* Animated vehicles */}
              {lane.vehicles > 0 && (
                <div className="relative h-full">
                  {[...Array(lane.vehicles)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute h-4 w-4 bg-white rounded-full shadow-lg"
                      style={{
                        left: `${(i * 25) % 100}%`,
                        animation: lane.speed > 0 ? `moveVehicle ${60 / lane.speed}s linear infinite` : 'none',
                        animationDelay: `${i * 0.5}s`
                      }}
                    ></div>
                  ))}
                </div>
              )}
              
              {/* Lane divider lines */}
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-dashed border-white/30"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const toggleHeatmap = () => {
    setShowHeatmap(!showHeatmap);
    // In a real implementation, this would toggle a heatmap layer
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
      {/* Add CSS for lane animation */}
      <style jsx>{`
        @keyframes moveVehicle {
          from { transform: translateX(-20px); }
          to { transform: translateX(100%); }
        }
      `}</style>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Main Content */}
      <div className="relative z-10 flex h-screen">
        {/* Left Side - Map (60%) */}
        <div className="w-[60%] relative">
          {/* Map Container */}
          <div id="incidents-map" className="w-full h-full" />
          
          {/* Floating Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <button
              onClick={toggleHeatmap}
              className={`backdrop-blur-md border rounded-lg p-3 transition-all ${
                showHeatmap 
                  ? 'bg-red-500/20 border-red-400 text-red-400' 
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
              title="Toggle Heatmap"
            >
              <Activity size={20} />
            </button>
            <button
              onClick={() => mapInstanceRef.current?.setView([18.5204, 73.8567], 13)}
              className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-3 text-white hover:bg-white/20 transition-all"
              title="Reset View"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </div>

        {/* Right Side - Panel (40%) */}
        <div className="w-[40%] p-6 overflow-y-auto">
          {/* Search + Filter Bar */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 mb-4">
            <div className="space-y-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={18} />
                <input
                  type="text"
                  placeholder="🔍 Search incidents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Filters */}
              <div className="flex space-x-2">
                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:border-cyan-400"
                >
                  <option value="All" className="bg-gray-800">All</option>
                  <option value="Critical" className="bg-gray-800">Critical</option>
                  <option value="Moderate" className="bg-gray-800">Moderate</option>
                  <option value="Minor" className="bg-gray-800">Minor</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:border-cyan-400"
                >
                  <option value="Latest" className="bg-gray-800">Latest</option>
                  <option value="Oldest" className="bg-gray-800">Oldest</option>
                  <option value="Severity" className="bg-gray-800">Severity</option>
                </select>
              </div>
            </div>
          </div>

          {/* Summary Strip */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-3 mb-4">
            <div className="flex justify-around text-sm text-center">
              <div>
                <span className="text-red-400">🔴 Critical: {stats.critical}</span>
              </div>
              <div>
                <span className="text-yellow-400">🟡 Moderate: {stats.moderate}</span>
              </div>
              <div>
                <span className="text-green-400">🟢 Minor: {stats.minor}</span>
              </div>
              <div>
                <span className="text-cyan-400">✅ Resolved: {stats.resolved}</span>
              </div>
            </div>
          </div>

          {/* Incident Cards List */}
          <div className="space-y-3">
            {filteredIncidents.map((incident) => (
              <div
                key={incident.id}
                className={`backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 transition-all ${
                  incident.status === 'Resolved' ? 'opacity-60' : ''
                }`}
                style={{
                  borderLeftColor: severityColors[incident.severity],
                  borderLeftWidth: '4px',
                  boxShadow: incident.status === 'Active' ? `0 0 15px ${severityColors[incident.severity]}40` : 'none'
                }}
              >
                {/* Top Row */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{getSeverityIcon(incident.severity)}</span>
                    <span className="text-white font-medium">{incident.type}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    incident.severity === 'Critical' ? 'bg-red-500/20 text-red-400' :
                    incident.severity === 'Moderate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {incident.severity}
                  </span>
                </div>

                {/* Middle Row */}
                <div className="flex items-center justify-between mb-2 text-sm">
                  <div className="flex items-center text-white/70">
                    <MapPin className="mr-1" size={14} />
                    {incident.location}
                  </div>
                  <div className="flex items-center text-white/70">
                    <AlertTriangle className="mr-1" size={14} />
                    {incident.affectedLanes?.length || 0} lanes
                  </div>
                </div>

                {/* Bottom Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      incident.status === 'Active' ? 'bg-red-500/20 text-red-400' :
                      incident.status === 'Under Review' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {incident.status}
                    </span>
                    <span className="text-white/50 text-xs flex items-center">
                      <Clock className="mr-1" size={12} />
                      {getTimeAgo(incident.reportedAt)}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setSelectedIncident(incident);
                        setShowModal(true);
                      }}
                      className="p-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    {incident.status !== 'Resolved' && (
                      <button
                        onClick={() => handleResolveIncident(incident.id)}
                        className="p-2 text-green-400 hover:text-green-300 transition-colors"
                        title="Resolve"
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Incident Detail Modal */}
      {showModal && selectedIncident && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/20">
              <h2 className="text-2xl font-bold text-white">Incident Details</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-white/70 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex h-[calc(90vh-80px)]">
              {/* Left Half - Mini Map */}
              <div className="w-1/2 p-6 border-r border-white/20">
                <h3 className="text-lg font-bold text-white mb-4">Location</h3>
                <div id="modal-map" className="w-full h-48 rounded-lg mb-4" />
                
                {/* Live Lane Simulation */}
                <h4 className="text-white font-medium mb-2">Live Lane Status</h4>
                <div className="bg-black/30 rounded-lg p-3">
                  <LaneSimulation lanes={laneStatus} currentTime={currentTime} />
                </div>
                
                {/* Lane Status Legend */}
                <div className="flex justify-around mt-3 text-xs">
                  <span className="text-green-400">🟢 Clear</span>
                  <span className="text-yellow-400">🟡 Slow</span>
                  <span className="text-red-400">🔴 Blocked</span>
                </div>
              </div>

              {/* Right Half - Full Details */}
              <div className="w-1/2 p-6 overflow-y-auto">
                <div className="space-y-4">
                  <div>
                    <span className="text-cyan-400">🚗</span>
                    <span className="text-white font-medium ml-2">Incident Type:</span>
                    <span className="text-white ml-2">{selectedIncident.type}</span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">📍</span>
                    <span className="text-white font-medium ml-2">Location:</span>
                    <span className="text-white ml-2">{selectedIncident.location}</span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">🕐</span>
                    <span className="text-white font-medium ml-2">Reported:</span>
                    <span className="text-white ml-2">
                      {new Date(selectedIncident.reportedAt).toLocaleString()}
                    </span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">⏱️</span>
                    <span className="text-white font-medium ml-2">Est. Clearance:</span>
                    <span className="text-white ml-2">{selectedIncident.estimatedClearance || 'Unknown'}</span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">👤</span>
                    <span className="text-white font-medium ml-2">Reported By:</span>
                    <span className="text-white ml-2">{selectedIncident.reportedBy}</span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">🛣️</span>
                    <span className="text-white font-medium ml-2">Affected Lanes:</span>
                    <span className="text-white ml-2">{selectedIncident.affectedLanes?.join(', ') || 'None'}</span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">🔴</span>
                    <span className="text-white font-medium ml-2">Severity:</span>
                    <span className={`ml-2 ${
                      selectedIncident.severity === 'Critical' ? 'text-red-400' :
                      selectedIncident.severity === 'Moderate' ? 'text-yellow-400' :
                      'text-green-400'
                    }`}>
                      {selectedIncident.severity}
                    </span>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">📝</span>
                    <span className="text-white font-medium ml-2">Description:</span>
                    <p className="text-white/80 mt-2 bg-white/5 p-3 rounded-lg">
                      {selectedIncident.description || 'No description provided'}
                    </p>
                  </div>
                  
                  <div>
                    <span className="text-cyan-400">🔔</span>
                    <span className="text-white font-medium ml-2">Commuters Notified:</span>
                    <span className={`ml-2 ${
                      selectedIncident.commutersNotified ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {selectedIncident.commutersNotified ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end space-x-3 p-6 border-t border-white/20">
              <button
                onClick={() => handleResolveIncident(selectedIncident.id)}
                disabled={selectedIncident.status === 'Resolved'}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                ✅ Mark Resolved
              </button>
              <button
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
              >
                👁️ Mark Under Review
              </button>
              <button
                className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
              >
                🔔 Notify Commuters
              </button>
              <button
                className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
              >
                📨 Export Report
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                ✏️ Edit Incident
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 backdrop-blur-md bg-white/10 border-t border-white/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-around text-center">
          <div>
            <div className="text-2xl font-bold text-white">{incidents.length}</div>
            <div className="text-sm text-white/70">Total incidents today</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-cyan-400">12m</div>
            <div className="text-sm text-white/70">Avg response time</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">8m</div>
            <div className="text-sm text-white/70">Fastest resolved</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-400">MG Road</div>
            <div className="text-sm text-white/70">Most affected road</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewIncidents;
