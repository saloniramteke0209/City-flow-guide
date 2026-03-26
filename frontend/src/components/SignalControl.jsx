import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const SignalControl = () => {
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedSignal, setSelectedSignal] = useState(null);
  const [prioritySignals, setPrioritySignals] = useState(new Set());
  const [toast, setToast] = useState(null);

  // Fetch signals on component mount
  useEffect(() => {
    fetchSignals();
  }, []);

  // Auto-refresh signals every 10 seconds
  useEffect(() => {
    const interval = setInterval(fetchSignals, 10000);
    return () => clearInterval(interval);
  }, []);

  // Handle priority timeout
  useEffect(() => {
    prioritySignals.forEach((signalId) => {
      const timer = setTimeout(() => {
        setPrioritySignals(prev => {
          const newSet = new Set(prev);
          newSet.delete(signalId);
          return newSet;
        });
        showToast(`Priority mode deactivated for Signal ${signalId}`, 'info');
      }, 30000); // 30 seconds

      return () => clearTimeout(timer);
    });
  }, [prioritySignals]);

  const fetchSignals = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/signals');
      setSignals(response.data);
    } catch (error) {
      console.error('Error fetching signals:', error);
      showToast('Failed to fetch signals', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleSignal = async (signalId) => {
    try {
      setLoading(true);
      const response = await axios.put(`/api/signals/${signalId}/toggle`);
      
      if (response.data.success) {
        await fetchSignals();
        showToast(`Signal ${signalId} ${response.data.signal.status} successfully`, 'success');
      }
    } catch (error) {
      console.error('Error toggling signal:', error);
      showToast('Failed to toggle signal', 'error');
    } finally {
      setLoading(false);
      setShowConfirmModal(false);
      setSelectedSignal(null);
    }
  };

  const activatePriority = async (signalId) => {
    try {
      setLoading(true);
      const response = await axios.post(`/api/signals/${signalId}/priority`);
      
      if (response.data.success) {
        await fetchSignals();
        setPrioritySignals(prev => new Set(prev).add(signalId));
        showToast(`Priority mode activated for Signal ${signalId}`, 'success');
        
        // Auto deactivate after 30 seconds
        setTimeout(() => {
          setPrioritySignals(prev => {
            const newSet = new Set(prev);
            newSet.delete(signalId);
            return newSet;
          });
          showToast(`Priority mode deactivated for Signal ${signalId}`, 'info');
        }, 30000);
      }
    } catch (error) {
      console.error('Error activating priority:', error);
      showToast('Failed to activate priority mode', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleToggleClick = (signal) => {
    setSelectedSignal(signal);
    setShowConfirmModal(true);
  };

  const confirmToggle = () => {
    if (selectedSignal) {
      toggleSignal(selectedSignal.id);
    }
  };

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-cyan-400">🚦 Signal Control Panel</h2>
        <button
          onClick={fetchSignals}
          className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Signals List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {loading && signals.length === 0 ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
            <p className="text-gray-400 mt-2">Loading signals...</p>
          </div>
        ) : signals.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No signals found
          </div>
        ) : (
          signals.map((signal) => (
            <div key={signal.id} className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-2 h-2 rounded-full ${
                      signal.status === 'active' ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                    }`}></div>
                    <span className="font-semibold text-white">Signal {signal.id}</span>
                    {prioritySignals.has(signal.id) && (
                      <span className="px-2 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-full text-xs">
                        Priority Active
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-300">{signal.name}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Last changed: {formatTime(signal.lastChanged)} by {signal.changedBy}
                  </div>
                </div>
                
                <div className={`px-2 py-1 rounded text-xs font-semibold ${
                  signal.status === 'active' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {signal.status === 'active' ? 'Active' : 'Disabled'}
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                {/* Toggle Switch */}
                <button
                  onClick={() => handleToggleClick(signal)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    signal.status === 'active' ? 'bg-cyan-400' : 'bg-gray-600'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    signal.status === 'active' ? 'translate-x-6' : 'translate-x-0.5'
                  }`}></div>
                </button>
                
                {/* Priority Button */}
                <button
                  onClick={() => activatePriority(signal.id)}
                  disabled={prioritySignals.has(signal.id)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                    prioritySignals.has(signal.id)
                      ? 'bg-cyan-500/30 text-cyan-300 cursor-not-allowed'
                      : 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/30'
                  }`}
                >
                  {prioritySignals.has(signal.id) ? 'Priority Active' : 'Priority'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && selectedSignal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Confirm Signal Toggle</h3>
            <div className="mb-6">
              <p className="text-gray-300 mb-2">
                Are you sure you want to {selectedSignal.status === 'active' ? 'disable' : 'enable'} Signal {selectedSignal.id}?
              </p>
              <p className="text-sm text-gray-400">
                Location: {selectedSignal.name}
              </p>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={confirmToggle}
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

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 px-4 py-3 rounded-lg border z-50 animate-pulse ${
          toast.type === 'success' 
            ? 'bg-green-500/20 border-green-500/50 text-green-400'
            : toast.type === 'error'
            ? 'bg-red-500/20 border-red-500/50 text-red-400'
            : 'bg-blue-500/20 border-blue-500/50 text-blue-400'
        }`}>
          <div className="flex items-center gap-2">
            <span>
              {toast.type === 'success' && '✅'}
              {toast.type === 'error' && '❌'}
              {toast.type === 'info' && 'ℹ️'}
            </span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};
