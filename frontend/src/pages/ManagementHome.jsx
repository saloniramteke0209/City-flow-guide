import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrafficSimulation } from '../components/TrafficSimulation';
import { SignalControl } from '../components/SignalControl';
import { SignalLog } from '../components/SignalLog';
import { IncidentPanel } from '../components/IncidentPanel';

export const ManagementHome = () => {
  const [stats, setStats] = useState({
    vehiclesActive: 0,
    congestionZones: 0,
    signalsNormal: 0,
    totalSignals: 0,
    incidents: 0
  });
  const [zones, setZones] = useState([]);
  const [signals, setSignals] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [signalLog, setSignalLog] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [selectedZone, setSelectedZone] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedSignal, setSelectedSignal] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch data on component mount
  useEffect(() => {
    fetchAllData();
    
    // Auto refresh every 10 seconds
    const interval = setInterval(fetchAllData, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchAllData = async () => {
    try {
      await Promise.all([
        fetchStats(),
        fetchZones(),
        fetchSignals(),
        fetchIncidents(),
        fetchSignalLog(),
        fetchPrediction()
      ]);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchZones = async () => {
    try {
      const response = await axios.get('/api/zones');
      setZones(response.data);
    } catch (error) {
      console.error('Error fetching zones:', error);
    }
  };

  const fetchSignals = async () => {
    try {
      const response = await axios.get('/api/signals');
      setSignals(response.data);
    } catch (error) {
      console.error('Error fetching signals:', error);
    }
  };

  const fetchIncidents = async () => {
    try {
      const response = await axios.get('/api/incidents');
      setIncidents(response.data);
    } catch (error) {
      console.error('Error fetching incidents:', error);
    }
  };

  const fetchSignalLog = async () => {
    try {
      const response = await axios.get('/api/signals/log');
      setSignalLog(response.data);
    } catch (error) {
      console.error('Error fetching signal log:', error);
    }
  };

  const fetchPrediction = async () => {
    try {
      const response = await axios.get('/api/prediction');
      setPrediction(response.data);
    } catch (error) {
      console.error('Error fetching prediction:', error);
    }
  };

  const toggleSignal = async (signalId) => {
    try {
      setLoading(true);
      await axios.put(`/api/signals/${signalId}/toggle`);
      await fetchSignals();
      await fetchSignalLog();
      setShowConfirmModal(false);
      setSelectedSignal(null);
    } catch (error) {
      console.error('Error toggling signal:', error);
      alert('Failed to toggle signal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const activatePriority = async (signalId) => {
    try {
      setLoading(true);
      await axios.post(`/api/signals/${signalId}/priority`);
      await fetchSignals();
      await fetchSignalLog();
      alert('Priority mode activated successfully!');
    } catch (error) {
      console.error('Error activating priority:', error);
      alert('Failed to activate priority mode. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resolveIncident = async (incidentId) => {
    try {
      setLoading(true);
      await axios.put(`/api/incidents/${incidentId}/resolve`);
      await fetchIncidents();
      await fetchStats();
    } catch (error) {
      console.error('Error resolving incident:', error);
      alert('Failed to resolve incident. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getCongestionColor = (level) => {
    if (level <= 40) return 'bg-green-500';
    if (level <= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getCongestionBg = (level) => {
    if (level <= 40) return 'bg-green-500/20 border-green-500/50 text-green-400';
    if (level <= 70) return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400';
    return 'bg-red-500/20 border-red-500/50 text-red-400';
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div className="fixed inset-0 bg-cover bg-center bg-no-repeat"
           style={{backgroundImage: 'url(https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)'}}>
      </div>
      
      {/* Dark Overlay */}
      <div className="fixed inset-0 bg-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl m-4 p-4">
          <div className="flex justify-between items-center">
            {/* Logo + Title */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center font-bold text-white text-xl">
                RM
              </div>
              <h1 className="text-2xl font-bold text-cyan-400">Traffic Management Console</h1>
            </div>
            
            {/* Live Stats Strip */}
            <div className="hidden lg:flex items-center space-x-8 text-white">
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400 animate-pulse">
                  {stats.vehiclesActive.toLocaleString()}
                </div>
                <div className="text-xs text-gray-300">Vehicles Active</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{stats.congestionZones}</div>
                <div className="text-xs text-gray-300">Congestion Zones</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">
                  {stats.signalsNormal}/{stats.totalSignals}
                </div>
                <div className="text-xs text-gray-300">Signals Normal</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{stats.incidents}</div>
                <div className="text-xs text-gray-300">Active Incidents</div>
              </div>
            </div>
            
            {/* Admin + Logout */}
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-white font-semibold">Sarah Chen</div>
                <div className="text-xs text-gray-300">System Administrator</div>
              </div>
              <button className="px-4 py-2 bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
                Logout
              </button>
            </div>
          </div>
          
          {/* Mobile Stats */}
          <div className="lg:hidden grid grid-cols-4 gap-2 mt-4 text-white text-center">
            <div>
              <div className="text-lg font-bold text-cyan-400">{stats.vehiclesActive}</div>
              <div className="text-xs text-gray-300">Vehicles</div>
            </div>
            <div>
              <div className="text-lg font-bold text-red-400">{stats.congestionZones}</div>
              <div className="text-xs text-gray-300">Zones</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-400">{stats.signalsNormal}/{stats.totalSignals}</div>
              <div className="text-xs text-gray-300">Signals</div>
            </div>
            <div>
              <div className="text-lg font-bold text-yellow-400">{stats.incidents}</div>
              <div className="text-xs text-gray-300">Incidents</div>
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4">
          
          {/* Column 1 - Traffic Simulation */}
          <TrafficSimulation />

          {/* Column 2 - Zone Map */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-cyan-400 mb-6">🗺️ Zone Overview</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {zones.map((zone) => (
                <div
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer
                    border-2 transition-all hover:scale-105 ${getCongestionBg(zone.congestion)}
                    ${zone.congestion > 70 ? 'animate-pulse' : ''}`}
                >
                  <div className="text-2xl font-bold">{zone.id}</div>
                  <div className="text-sm">{zone.congestion}%</div>
                  <div className="text-xs opacity-75">{zone.name}</div>
                </div>
              ))}
            </div>
            
            <div className="text-center text-sm text-gray-400">
              🟢 Clear: {zones.filter(z => z.congestion <= 40).length} | 
              🟡 Moderate: {zones.filter(z => z.congestion > 40 && z.congestion <= 70).length} | 
              🔴 Heavy: {zones.filter(z => z.congestion > 70).length}
            </div>
          </div>

          {/* Column 3 - Signal Control */}
          <SignalControl />
        </div>

        {/* Row 2 Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4">
          
          {/* AI Prediction Card */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-cyan-400">🤖 AI Prediction</h3>
              <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs">AI Powered</span>
            </div>
            
            {prediction ? (
              <div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">30 min:</span>
                    <span className="text-cyan-400 font-semibold">{prediction['30min']}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">60 min:</span>
                    <span className="text-cyan-400 font-semibold">{prediction['60min']}%</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
                  <div className="text-xs text-yellow-400">
                    ⚠️ High congestion expected during evening rush hour
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-8">
                Loading predictions...
              </div>
            )}
          </div>

          {/* Incident Reports */}
          <IncidentPanel />

          {/* Signal Override Log */}
          <SignalLog />
        </div>
      </div>

      {/* Zone Details Modal */}
      {selectedZone && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Zone Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Zone ID:</span>
                <span className="text-white">{selectedZone.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Name:</span>
                <span className="text-white">{selectedZone.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Congestion:</span>
                <span className={`font-semibold ${getCongestionBg(selectedZone.congestion).replace('bg-', 'text-').replace('/20', '').replace('/50', '').replace(' border-green-500/50', '').replace(' border-yellow-500/50', '').replace(' border-red-500/50', '')}`}>
                  {selectedZone.congestion}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Status:</span>
                <span className="text-white">
                  {selectedZone.congestion <= 40 ? 'Clear' : selectedZone.congestion <= 70 ? 'Moderate' : 'Heavy'}
                </span>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedZone(null)}
              className="w-full mt-6 px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Signal Toggle Confirmation Modal */}
      {showConfirmModal && selectedSignal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Confirm Signal Toggle</h3>
            <div className="mb-6">
              <p className="text-gray-300">
                Are you sure you want to {selectedSignal.active ? 'disable' : 'enable'} signal {selectedSignal.id}?
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Location: {selectedSignal.location}
              </p>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => toggleSignal(selectedSignal.id)}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition-colors disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Confirm'}
              </button>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setSelectedSignal(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
