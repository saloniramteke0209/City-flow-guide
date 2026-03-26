import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const TrafficSimulation = () => {
  const [simulationData, setSimulationData] = useState({
    vehicleCount: 0,
    congestionLevel: 0,
    timestamp: new Date().toISOString(),
    isPeakHour: false,
    trend: 'stable'
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(false);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Fetch simulation data
  useEffect(() => {
    fetchSimulationData();
    
    // Auto fetch every 10 seconds
    const interval = setInterval(fetchSimulationData, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchSimulationData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/simulation');
      setSimulationData(response.data);
    } catch (error) {
      console.error('Error fetching simulation data:', error);
      // Set fallback data on error
      setSimulationData({
        vehicleCount: Math.floor(Math.random() * 500) + 1000,
        congestionLevel: Math.floor(Math.random() * 100),
        timestamp: new Date().toISOString(),
        isPeakHour: isCurrentlyPeakHour(),
        trend: 'stable'
      });
    } finally {
      setLoading(false);
    }
  };

  const isCurrentlyPeakHour = () => {
    const hour = new Date().getHours();
    return (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
  };

  const getCongestionColor = (level) => {
    if (level <= 40) return 'bg-green-500';
    if (level <= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getCongestionTextColor = (level) => {
    if (level <= 40) return 'text-green-400';
    if (level <= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return '📈';
      case 'decreasing': return '📉';
      default: return '➡️';
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-cyan-400 mb-6">🚦 Traffic Simulation</h2>
      
      {/* Animated Road with Vehicles */}
      <div className="mb-6">
        <div className="relative h-20 bg-gray-800/50 rounded-lg overflow-hidden border border-gray-700/50">
          {/* Road lanes */}
          <div className="absolute inset-0 flex">
            <div className="flex-1 border-r border-gray-600/50"></div>
            <div className="flex-1 border-r border-gray-600/50"></div>
            <div className="flex-1"></div>
          </div>
          
          {/* Animated vehicles */}
          <div className="absolute inset-0">
            {/* Vehicle 1 - Fast */}
            <div 
              className="absolute top-2 h-4 w-8 bg-cyan-400 rounded animate-move-fast"
              style={{
                animation: 'moveFast 3s linear infinite',
                boxShadow: '0 0 10px rgba(0, 245, 255, 0.5)'
              }}
            ></div>
            
            {/* Vehicle 2 - Medium */}
            <div 
              className="absolute top-8 h-4 w-8 bg-green-400 rounded animate-move-medium"
              style={{
                animation: 'moveMedium 4s linear infinite',
                animationDelay: '1s',
                boxShadow: '0 0 10px rgba(0, 255, 136, 0.5)'
              }}
            ></div>
            
            {/* Vehicle 3 - Slow */}
            <div 
              className="absolute top-14 h-4 w-8 bg-yellow-400 rounded animate-move-slow"
              style={{
                animation: 'moveSlow 5s linear infinite',
                animationDelay: '2s',
                boxShadow: '0 0 10px rgba(255, 170, 0, 0.5)'
              }}
            ></div>
            
            {/* Vehicle 4 - Emergency */}
            {simulationData.isPeakHour && (
              <div 
                className="absolute top-11 h-4 w-10 bg-red-500 rounded animate-move-fast"
                style={{
                  animation: 'moveFast 2.5s linear infinite',
                  animationDelay: '0.5s',
                  boxShadow: '0 0 15px rgba(255, 59, 48, 0.8)'
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                  🚑
                </div>
              </div>
            )}
          </div>
          
          {/* Road markings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-0.5 bg-yellow-400/30 opacity-50"></div>
          </div>
        </div>
      </div>

      {/* Vehicle Counter */}
      <div className="text-center mb-6">
        <div className={`text-5xl font-bold ${getCongestionTextColor(simulationData.congestionLevel)} transition-colors duration-500`}>
          {loading ? (
            <div className="animate-pulse">---</div>
          ) : (
            <span className="inline-block">
              {simulationData.vehicleCount.toLocaleString()}
            </span>
          )}
        </div>
        <div className="text-sm text-gray-300">Current Vehicle Count</div>
        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="text-xs text-gray-400">Trend:</span>
          <span className="text-xs">{getTrendIcon(simulationData.trend)}</span>
        </div>
      </div>

      {/* Congestion Level - Circular Gauge */}
      <div className="mb-6">
        <div className="flex justify-center mb-3">
          <div className="relative w-32 h-32">
            {/* Background circle */}
            <div className="absolute inset-0 rounded-full bg-gray-800/50 border-4 border-gray-700/50"></div>
            
            {/* Progress circle */}
            <div className="absolute inset-0 rounded-full border-4 border-gray-700/50 border-t-transparent border-r-transparent border-b-transparent"
                 style={{
                   transform: `rotate(${(simulationData.congestionLevel / 100) * 360}deg)`,
                   transition: 'transform 1s ease-in-out',
                   borderColor: simulationData.congestionLevel <= 40 ? '#10b981' : 
                                 simulationData.congestionLevel <= 70 ? '#eab308' : '#ef4444'
                 }}>
            </div>
            
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className={`text-2xl font-bold ${getCongestionTextColor(simulationData.congestionLevel)}`}>
                {simulationData.congestionLevel}%
              </div>
              <div className="text-xs text-gray-400">Congestion</div>
            </div>
          </div>
        </div>
        
        {/* Congestion indicator */}
        <div className="flex justify-center">
          <div className={`px-3 py-1 rounded-full text-sm font-semibold border ${getCongestionBg(simulationData.congestionLevel)} animate-pulse`}>
            {simulationData.congestionLevel <= 40 ? '🟢 Light Traffic' : 
             simulationData.congestionLevel <= 70 ? '🟡 Moderate Traffic' : 
             '🔴 Heavy Traffic'}
          </div>
        </div>
      </div>

      {/* Live Timestamp */}
      <div className="text-center text-sm text-gray-400 mb-4">
        Last updated: {formatTime(currentTime)}
      </div>

      {/* Peak Hour Badge */}
      <div className="text-center">
        {simulationData.isPeakHour ? (
          <div className="inline-flex items-center px-4 py-2 bg-yellow-500/20 border border-yellow-500/50 text-yellow-400 rounded-full text-sm animate-pulse">
            <span className="mr-2">⚡</span>
            Peak Hour Active
          </div>
        ) : (
          <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 border border-blue-500/50 text-blue-400 rounded-full text-sm">
            <span className="mr-2">🌙</span>
            Off-Peak Hours
          </div>
        )}
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="absolute top-2 right-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        </div>
      )}

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes moveFast {
          0% { left: -40px; }
          100% { left: 100%; }
        }
        
        @keyframes moveMedium {
          0% { left: -40px; }
          100% { left: 100%; }
        }
        
        @keyframes moveSlow {
          0% { left: -40px; }
          100% { left: 100%; }
        }
        
        .animate-move-fast {
          animation: moveFast 3s linear infinite;
        }
        
        .animate-move-medium {
          animation: moveMedium 4s linear infinite;
        }
        
        .animate-move-slow {
          animation: moveSlow 5s linear infinite;
        }
      `}</style>
    </div>
  );
};
