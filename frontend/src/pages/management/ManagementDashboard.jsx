import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Users,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Eye,
  Settings,
  Bell,
  Navigation,
  Zap,
  Shield,
  Target,
  PlusCircle,
  FileText,
  Video,
  X,
  Play,
  RefreshCw,
  Camera,
  Upload
} from 'lucide-react';
import DashboardHeader from '../../components/DashboardHeader';

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const ManagementDashboard = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lanes, setLanes] = useState([
    { id: 1, video: null, incident: null, videoUrl: null, metrics: { speed: 65, density: 12 }, isManualBlock: false },
    { id: 2, video: null, incident: null, videoUrl: null, metrics: { speed: 58, density: 18 }, isManualBlock: false },
    { id: 3, video: null, incident: null, videoUrl: null, metrics: { speed: 72, density: 8 }, isManualBlock: false },
    { id: 4, video: null, incident: null, videoUrl: null, metrics: { speed: 60, density: 15 }, isManualBlock: false },
  ]);
  const [report, setReport] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [validationError, setValidationError] = useState(null);

  const incidentTypes = ['Accident', 'Road Block', 'Heavy Traffic', 'Normal'];

  // Sambhajinagar zones
  const [zones] = useState([
    { id: 1, name: 'Old City', roads: ['Gulmandi', 'Osmanpura'], congestion: 72, color: '#dc2626' },
    { id: 2, name: 'CIDCO', roads: ['N-1', 'N-6', 'TV Centre'], congestion: 45, color: '#eab308' },
    { id: 3, name: 'Waluj MIDC', roads: ['MIDC Road', 'Waluj Junction'], congestion: 38, color: '#10b981' },
    { id: 4, name: 'Garkheda', roads: ['Garkheda Junction', 'Satara Parisar'], congestion: 55, color: '#06b6d4' },
    { id: 5, name: 'Cantonment', roads: ['Cantonment Road', 'Aurangabad Road'], congestion: 30, color: '#8b5cf6' }
  ]);

  // Sambhajinagar signals
  const [signals, setSignals] = useState([
    { id: 1, name: 'Kranti Chowk', status: 'active', priority: false },
    { id: 2, name: 'Osmanpura Circle', status: 'active', priority: false },
    { id: 3, name: 'Padegaon Junction', status: 'active', priority: true },
    { id: 4, name: 'MIDC Waluj', status: 'disabled', priority: false },
    { id: 5, name: 'Garkheda Junction', status: 'active', priority: false },
    { id: 6, name: 'TV Centre Chowk', status: 'active', priority: false },
    { id: 7, name: 'Cidco Junction', status: 'active', priority: false },
    { id: 8, name: 'Nirala Bazar', status: 'active', priority: false }
  ]);

  // Recent incidents
  const [recentIncidents] = useState([
    { type: 'Accident', location: 'Kranti Chowk', severity: 'critical', time: '2m ago' },
    { type: 'Roadblock', location: 'Jalna Road', severity: 'moderate', time: '5m ago' },
    { type: 'Breakdown', location: 'Osmanpura', severity: 'minor', time: '8m ago' },
    { type: 'Signal', location: 'Cidco', severity: 'moderate', time: '12m ago' },
    { type: 'Weather', location: 'MIDC', severity: 'minor', time: '15m ago' }
  ]);

  // Lane status for top roads
  const [laneStatus, setLaneStatus] = useState({
    'Kranti Chowk': {
      lane1: { status: 'blocked', speed: 0, vehicles: 0 },
      lane2: { status: 'slow', speed: 20, vehicles: 2 },
      lane3: { status: 'clear', speed: 60, vehicles: 5 }
    },
    'Jalna Road': {
      lane1: { status: 'clear', speed: 60, vehicles: 5 },
      lane2: { status: 'clear', speed: 60, vehicles: 5 },
      lane3: { status: 'slow', speed: 20, vehicles: 2 }
    },
    'Osmanpura Circle': {
      lane1: { status: 'slow', speed: 20, vehicles: 2 },
      lane2: { status: 'clear', speed: 60, vehicles: 5 },
      lane3: { status: 'clear', speed: 60, vehicles: 5 }
    }
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Live Metrics Fluctuation for Lanes
  useEffect(() => {
    const interval = setInterval(() => {
      setLanes(prev => prev.map(lane => {
        if (lane.isManualBlock || lane.incident === 'Accident') return lane;
        const speedDelta = Math.random() * 4 - 2;
        const densityDelta = Math.random() * 6 - 3;
        return {
          ...lane,
          metrics: {
            speed: Math.round(Math.max(0, Math.min(120, lane.metrics.speed + speedDelta))),
            density: Math.round(Math.max(0, Math.min(100, lane.metrics.density + densityDelta)))
          }
        };
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleVideoUpload = (laneId, file) => {
    if (!file) return;

    // Simulated "Traffic Only" Validation
    const isTrafficFile = file.name.toLowerCase().includes('traffic') || file.name.toLowerCase().includes('road') || file.name.toLowerCase().includes('car');

    if (!isTrafficFile) {
      setValidationError(`Lane ${laneId}: Upload failed. Video must be related to traffic flow.`);
      setTimeout(() => setValidationError(null), 3000);
      return;
    }

    const videoUrl = URL.createObjectURL(file);
    setLanes(prev => prev.map(lane =>
      lane.id === laneId ? {
        ...lane,
        video: file,
        videoUrl,
        incident: null,
        metrics: {
          speed: Math.floor(Math.random() * 40) + 40,
          density: Math.floor(Math.random() * 30) + 20
        }
      } : lane
    ));
    setValidationError(null);
  };

  const handleManualAction = (laneId, action) => {
    setLanes(prev => prev.map(lane => {
      if (lane.id === laneId) {
        if (action === 'block') {
          return { ...lane, isManualBlock: true, incident: 'Road Block', metrics: { speed: 0, density: 100 } };
        } else {
          return { ...lane, isManualBlock: false, incident: 'Normal', metrics: { speed: 60, density: 15 } };
        }
      }
      return lane;
    }));
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'critical':
      case 'high':
        return 'bg-red-500/30 text-red-300';
      case 'moderate':
      case 'medium':
        return 'bg-yellow-500/30 text-yellow-300';
      case 'minor':
      case 'low':
        return 'bg-green-500/30 text-green-300';
      default:
        return 'bg-white/20 text-white/70';
    }
  };

  const getSignalStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'enabled':
        return 'bg-green-500';
      case 'disabled':
      case 'inactive':
        return 'bg-red-500';
      case 'priority':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-500';
    }
  };

  const generateReport = () => {
    const uploadedLanes = lanes.filter(lane => lane.video || lane.isManualBlock);
    if (uploadedLanes.length === 0) {
      setValidationError("Please upload at least one traffic video or manually block a lane.");
      setTimeout(() => setValidationError(null), 3000);
      return;
    }

    setIsSimulating(true);

    setTimeout(() => {
      const newLanes = lanes.map(lane => {
        if (lane.isManualBlock) return lane;
        if (lane.video) {
          const randomIncident = incidentTypes[Math.floor(Math.random() * incidentTypes.length)];
          const metrics = randomIncident === 'Normal'
            ? { speed: 65, density: 10 }
            : { speed: Math.floor(Math.random() * 30), density: Math.floor(Math.random() * 50) + 40 };
          return { ...lane, incident: randomIncident, metrics };
        }
        return lane;
      });

      const newReportEntries = newLanes
        .filter(lane => lane.video || lane.isManualBlock)
        .map(lane => ({
          laneNumber: lane.id,
          incidentType: lane.incident || 'Normal',
          timestamp: new Date().toLocaleString(),
          isManual: lane.isManualBlock
        }));

      setLanes(newLanes);
      setReport(newReportEntries);
      setIsSimulating(false);
      setShowPopup(true);
    }, 2000);
  };

  const getCongestionColor = (congestion) => {
    if (congestion >= 75) return 'text-red-400';
    if (congestion >= 50) return 'text-yellow-400';
    return 'text-green-400';
  };

  const LaneSimulation = ({ lanes, roadName }) => {
    return (
      <div className="space-y-2">
        <div className="text-white text-sm font-medium mb-2">{roadName}</div>
        {Object.entries(lanes).map(([laneId, lane], index) => (
          <div key={laneId} className="relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white/70 text-xs">
                Lane {index + 1} | {lane.speed} km/h | {lane.status}
              </span>
            </div>
            <div className="relative h-6 bg-gray-800 rounded-lg overflow-hidden">
              <div className={`absolute inset-0 ${lane.status === 'blocked' ? 'bg-red-500' :
                lane.status === 'slow' ? 'bg-yellow-500' : 'bg-green-500'
                } opacity-30`}></div>

              {lane.vehicles > 0 && (
                <div className="relative h-full">
                  {[...Array(lane.vehicles)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute h-3 w-3 bg-white rounded-full shadow-lg"
                      style={{
                        left: `${(i * 25) % 100}%`,
                        animation: lane.speed > 0 ? `moveVehicle ${60 / lane.speed}s linear infinite` : 'none',
                        animationDelay: `${i * 0.3}s`
                      }}
                    ></div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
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
      {/* Dark overlay — MUST be here */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Dashboard Header */}
      <DashboardHeader role="management" />

      {/* Animation Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes moveVehicle {
          from { transform: translateX(-20px); }
          to { transform: translateX(100%); }
        }
      `}} />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen pt-8">
        {/* Page Title Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-6">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <Shield className="text-blue-400 w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-black text-white">Control Room</h1>
                  <p className="text-blue-400/80 text-sm font-bold uppercase tracking-widest">Global Traffic Monitor</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/live-traffic')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all hover:scale-105 flex items-center gap-2"
              >
                <Eye size={20} />
                Live Monitor
              </button>
            </div>
          </div>
        </div>

        {/* Live Stats Strip */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 mb-6">
          <div className="flex justify-around text-center">
            {/* Using computed stats instead of static liveStats if needed, but for now keeping it simple */}
            <div>
              <div className="text-2xl font-bold text-white flex items-center justify-center">
                <Activity className="mr-2" size={24} />
                {(1240 + lanes.reduce((acc, l) => acc + (l.metrics?.speed || 0), 0)).toLocaleString()}
              </div>
              <div className="text-white/70 text-sm">Vehicles</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400 flex items-center justify-center">
                <AlertTriangle className="mr-2" size={24} />
                {lanes.filter(l => l.incident && l.incident !== 'Normal').length}
              </div>
              <div className="text-white/70 text-sm">Active Incidents</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400 flex items-center justify-center">
                <Users className="mr-2" size={24} />
                18
              </div>
              <div className="text-white/70 text-sm">Staff Active</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400 flex items-center justify-center">
                <Target className="mr-2" size={24} />
                18/22
              </div>
              <div className="text-white/70 text-sm">Signals</div>
            </div>
          </div>
        </div>

        {/* Validation Error Alert */}
        {validationError && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-6 animate-fade-in">
            <div className="bg-red-500/20 border border-red-500/50 rounded-2xl p-4 flex items-center gap-3 text-red-400">
              <AlertTriangle size={20} />
              <span className="font-bold text-sm tracking-tight">{validationError}</span>
            </div>
          </div>
        )}

        {/* Lane AI Analysis & Control Section */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 mb-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-white flex items-center gap-3">
                <Video className="text-cyan-400" size={28} />
                Lane AI Analysis & Simulation
              </h2>
              <p className="text-white/50 text-sm mt-1">Upload traffic feeds or manually control lane states for AI prediction.</p>
            </div>
            <button
              onClick={generateReport}
              disabled={isSimulating}
              className={`flex items-center gap-3 px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all ${isSimulating
                ? 'bg-white/5 text-white/20 cursor-not-allowed'
                : 'bg-white text-black hover:bg-cyan-500 hover:text-white shadow-xl active:scale-95'
                }`}
            >
              {isSimulating ? <RefreshCw className="animate-spin" size={18} /> : <Zap size={18} fill="currentColor" />}
              {isSimulating ? 'Processing AI...' : 'Run Simulation'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lanes.map((lane) => (
              <div key={lane.id} className={`bg-white/5 rounded-[32px] p-6 border transition-all duration-500 ${lane.incident && lane.incident !== 'Normal' ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 'border-white/10 hover:border-white/20'}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs">0{lane.id}</span>
                  {lane.video && (
                    <span className="text-[10px] font-black uppercase text-cyan-400 flex items-center gap-1">
                      <Camera size={10} /> Live
                    </span>
                  )}
                </div>

                {/* Video Placeholder/Feed */}
                <div className="aspect-video bg-black/40 rounded-2xl mb-4 border border-white/5 overflow-hidden flex items-center justify-center relative group">
                  {lane.video ? (
                    <div className="w-full h-full relative">
                      <video src={lane.videoUrl} className={`w-full h-full object-cover transition-all duration-1000 ${lane.incident === 'Accident' ? 'sepia hue-rotate-[320deg] brightness-50' : lane.incident === 'Heavy Traffic' ? 'saturate-200 contrast-125' : ''}`} autoPlay loop muted />
                      {lane.incident && lane.incident !== 'Normal' && (
                        <div className="absolute inset-0 bg-red-500/10 animate-pulse pointer-events-none" />
                      )}
                    </div>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center">
                      <Upload size={24} className="text-white/20 group-hover:text-cyan-400 transition-colors" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-white/20 mt-2">Upload Feed</span>
                      <input type="file" className="hidden" accept="video/*" onChange={(e) => handleVideoUpload(lane.id, e.target.files[0])} />
                    </label>
                  )}
                  {lane.incident && (
                    <div className={`absolute top-2 left-2 px-2 py-1 rounded-md text-[8px] font-black uppercase border z-20 ${lane.incident === 'Normal' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.3)]'}`}>
                      {lane.incident}
                    </div>
                  )}
                  {/* Digital Overlay */}
                  <div className="absolute bottom-2 right-2 text-[8px] font-mono text-white/20 pointer-events-none">
                    L-{lane.id} // {(lane.metrics.speed * 1.4).toFixed(1)} FPS
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
                    <p className="text-[8px] uppercase text-white/30 font-black">Speed</p>
                    <p className="text-sm font-bold">{lane.metrics.speed} <span className="text-[8px] opacity-40">km/h</span></p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-2 text-center border border-white/5">
                    <p className="text-[8px] uppercase text-white/30 font-black">Density</p>
                    <p className="text-sm font-bold">{lane.metrics.density}<span className="text-[8px] opacity-40">%</span></p>
                  </div>
                </div>

                {/* Manual Control */}
                <button
                  onClick={() => handleManualAction(lane.id, lane.isManualBlock ? 'clear' : 'block')}
                  className={`w-full py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${lane.isManualBlock
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500 hover:text-white'
                    }`}
                >
                  {lane.isManualBlock ? 'Clear Blockade' : 'Block Road'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Grid Elements (Simulation, Incidents, Signals) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Column 1 - Traffic Simulation */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <Activity className="mr-2" size={20} />
              Traffic Simulation
            </h3>
            <div className="space-y-4">
              <div className="bg-black/30 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white">Vehicle Count</span>
                  <span className="text-cyan-400 font-bold">{lanes.reduce((acc, l) => acc + (l.metrics?.speed || 0), 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white">Congestion</span>
                  <span className={getCongestionColor(65)}>65%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-red-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm">Trend</span>
                <div className="flex items-center text-red-400">
                  <TrendingUp size={16} className="mr-1" />
                  <span className="text-sm">+12%</span>
                </div>
              </div>

              <div className="text-white/50 text-xs">
                Last updated: {currentTime.toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Column 2 - Live Incidents Feed */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <AlertTriangle className="mr-2" size={20} />
              Live Incidents Feed
            </h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {recentIncidents.map((incident, index) => (
                <div key={index} className="bg-white/5 rounded-lg p-3 border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">{incident.type}</div>
                      <div className="text-white/70 text-sm">{incident.location}</div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs ${getSeverityColor(incident.severity)}`}>
                      {incident.severity}
                    </div>
                  </div>
                  <div className="text-white/50 text-xs mt-1">{incident.time}</div>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/view-incidents')}
              className="w-full mt-4 px-4 py-2 bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
            >
              <Eye className="inline mr-2" size={16} />
              View All
            </button>
          </div>

          {/* Column 3 - Signal Control */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <Target className="mr-2" size={20} />
              Signal Control
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {signals.map((signal) => (
                <div key={signal.id} className="flex items-center justify-between p-2 bg-white/5 rounded">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${getSignalStatusColor(signal.status)}`}></div>
                    <span className="text-white text-sm">{signal.name}</span>
                    {signal.priority && <Zap className="text-yellow-400" size={12} />}
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => toggleSignal(signal.id)}
                      className={`px-2 py-1 rounded text-xs ${signal.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                        }`}
                    >
                      {signal.status === 'active' ? 'ON' : 'OFF'}
                    </button>
                    <button
                      onClick={() => togglePriority(signal.id)}
                      className={`px-2 py-1 rounded text-xs ${signal.priority
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-gray-500/20 text-gray-400'
                        }`}
                    >
                      {signal.priority ? 'PR' : 'NR'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 mb-6">
          {/* AI Prediction Card */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <TrendingUp className="mr-2" size={20} />
              AI Prediction
            </h3>
            <div className="space-y-3">
              <div>
                <div className="text-white/70 text-sm">Next 30 min</div>
                <div className="text-red-400 font-bold">High Congestion</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <div className="text-white/70 text-sm">Next 60 min</div>
                <div className="text-yellow-400 font-bold">Moderate Traffic</div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div className="text-xs text-white/50">
                For: Kranti Chowk, Jalna Road, Osmanpura
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 - Lane Status Overview */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Navigation className="mr-2" size={20} />
            Lane Status Overview
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Object.entries(laneStatus).map(([roadName, lanes]) => (
              <div key={roadName} className="bg-black/30 rounded-lg p-4">
                <LaneSimulation lanes={lanes} roadName={roadName} />
                <div className="text-white/50 text-xs mt-2">
                  Updated: {currentTime.toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Futuristic Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fade-in backdrop-blur-md">
          <div className="absolute inset-0 bg-black/80" onClick={() => setShowPopup(false)} />
          <div className="relative bg-[#111] border border-white/10 rounded-[60px] p-12 md:p-16 max-w-lg w-full shadow-2xl flex flex-col items-center text-center animate-slide-up overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            <div className="absolute -top-24 w-48 h-48 bg-cyan-500/20 blur-[80px] rounded-full" />

            <div className="relative w-32 h-32 rounded-[40px] bg-green-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.3)] mb-10 transform -rotate-6">
              <CheckCircle size={64} className="text-white" />
            </div>

            <h2 className="relative text-5xl font-black tracking-tighter text-white mb-4">Incident Registered</h2>
            <p className="relative text-white/40 font-bold text-lg leading-relaxed mb-12">
              The traffic incident has been successfully registered and categorized by the AI unit. Central Control has been notified for immediate action.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="relative w-full py-6 rounded-3xl bg-white text-black font-black text-xl hover:bg-cyan-400 hover:text-white transition-all transform hover:scale-[1.02] active:scale-95 shadow-2xl"
            >
              Acknowledge
            </button>

            <p className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] opacity-20">Control Room Protocol v.4.0.2</p>
          </div>
        </div>
      )}

      {/* Global CSS for Premium Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(60px) rotate(2deg); }
          to { opacity: 1; transform: translateY(0) rotate(0); }
        }
        .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(0.2, 1, 0.2, 1) forwards; }
      `}} />
    </div>
  );
};

export default ManagementDashboard;
