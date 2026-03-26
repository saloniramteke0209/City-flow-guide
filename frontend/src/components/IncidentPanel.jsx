import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const IncidentPanel = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resolvingId, setResolvingId] = useState(null);

  // Fetch incidents on component mount
  useEffect(() => {
    fetchIncidents();
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchIncidents, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/incidents');
      setIncidents(response.data);
    } catch (error) {
      console.error('Error fetching incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const resolveIncident = async (incidentId) => {
    try {
      setResolvingId(incidentId);
      
      // Optimistically update UI
      setIncidents(prev => prev.map(incident => 
        incident.id === incidentId 
          ? { ...incident, status: 'resolved', resolvedAt: new Date().toISOString() }
          : incident
      ));

      // Call API
      const response = await axios.put(`/api/incidents/${incidentId}/resolve`);
      
      if (response.data.success) {
        // Refresh data after successful resolution
        setTimeout(() => {
          fetchIncidents();
        }, 1000); // Allow animation to complete
      }
    } catch (error) {
      console.error('Error resolving incident:', error);
      // Revert optimistic update on error
      fetchIncidents();
    } finally {
      setResolvingId(null);
    }
  };

  const reviewIncident = (incidentId) => {
    // Open incident details or review modal
    console.log('Review incident:', incidentId);
    // This could open a modal with more details
    alert(`Review functionality for incident ${incidentId} would show detailed information here.`);
  };

  const getIncidentIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'accident':
        return '🚗';
      case 'roadblock':
        return '🚧';
      case 'breakdown':
        return '⚠️';
      case 'construction':
        return '🚧';
      case 'emergency':
        return '🚑';
      default:
        return '⚠️';
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'unresolved':
        return 'bg-red-500/20 border-red-500/50 text-red-400';
      case 'under review':
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400';
      case 'resolved':
        return 'bg-green-500/20 border-green-500/50 text-green-400';
      default:
        return 'bg-gray-500/20 border-gray-500/50 text-gray-400';
    }
  };

  const getStatusText = (status) => {
    switch (status.toLowerCase()) {
      case 'unresolved':
        return 'Unresolved';
      case 'under review':
        return 'Under Review';
      case 'resolved':
        return 'Resolved';
      default:
        return status;
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const unresolvedCount = incidents.filter(i => i.status === 'unresolved').length;

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-cyan-400">🚨 Incident Reports</h2>
        <div className="flex items-center gap-3">
          {unresolvedCount > 0 && (
            <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-semibold">
              {unresolvedCount}
            </span>
          )}
          <button
            onClick={fetchIncidents}
            className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {loading && incidents.length === 0 ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
            <p className="text-gray-400 mt-2">Loading incidents...</p>
          </div>
        ) : incidents.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No incidents reported
          </div>
        ) : (
          incidents.map((incident) => (
            <div
              key={incident.id}
              className={`bg-white/5 rounded-lg p-4 transition-all duration-500 ${
                incident.status === 'resolved' 
                  ? 'opacity-50 scale-95' 
                  : 'hover:bg-white/10 hover:scale-102'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-start gap-3 flex-1">
                  <div className="text-2xl">
                    {getIncidentIcon(incident.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="font-medium text-white text-sm mb-1">
                      {incident.title || `${incident.type.charAt(0).toUpperCase() + incident.type.slice(1)} Incident`}
                    </div>
                    <div className="text-sm text-gray-300 mb-1">
                      📍 {incident.location}
                    </div>
                    <div className="text-xs text-gray-400">
                      Reported: {formatDate(incident.timestamp)}
                    </div>
                    {incident.status === 'resolved' && incident.resolvedAt && (
                      <div className="text-xs text-green-400 mt-1">
                        ✅ Resolved: {formatDate(incident.resolvedAt)}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <div className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(incident.status)}`}>
                    {getStatusText(incident.status)}
                  </div>
                  
                  {incident.severity && (
                    <div className={`text-xs px-2 py-1 rounded ${
                      incident.severity === 'high' 
                        ? 'bg-red-500/20 text-red-400'
                        : incident.severity === 'medium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {incident.severity}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Action Buttons */}
              {incident.status !== 'resolved' && (
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => resolveIncident(incident.id)}
                    disabled={resolvingId === incident.id}
                    className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                      resolvingId === incident.id
                        ? 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
                        : 'bg-green-500/20 border border-green-500/50 text-green-400 hover:bg-green-500/30'
                    }`}
                  >
                    {resolvingId === incident.id ? (
                      <span className="flex items-center gap-1">
                        <div className="w-3 h-3 border border-green-400 border-t-transparent rounded-full animate-spin"></div>
                        Resolving...
                      </span>
                    ) : (
                      '✅ Resolve'
                    )}
                  </button>
                  
                  <button
                    onClick={() => reviewIncident(incident.id)}
                    className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded text-xs font-semibold hover:bg-cyan-500/30 transition-colors"
                  >
                    👁️ Review
                  </button>
                </div>
              )}
              
              {incident.status === 'resolved' && (
                <div className="flex justify-end mt-3">
                  <div className="text-xs text-green-400 flex items-center gap-1">
                    ✅ Resolved successfully
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Summary Stats */}
      {incidents.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="grid grid-cols-3 gap-4 text-center text-xs">
            <div>
              <div className="text-red-400 font-semibold">
                {incidents.filter(i => i.status === 'unresolved').length}
              </div>
              <div className="text-gray-400">Unresolved</div>
            </div>
            <div>
              <div className="text-yellow-400 font-semibold">
                {incidents.filter(i => i.status === 'under review').length}
              </div>
              <div className="text-gray-400">Under Review</div>
            </div>
            <div>
              <div className="text-green-400 font-semibold">
                {incidents.filter(i => i.status === 'resolved').length}
              </div>
              <div className="text-gray-400">Resolved</div>
            </div>
          </div>
        </div>
      )}

      {/* Auto-refresh indicator */}
      <div className="mt-4 text-center text-xs text-gray-500">
        Auto-refresh every 30 seconds
      </div>
    </div>
  );
};
