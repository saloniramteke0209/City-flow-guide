import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Video,
  Home,
  Upload,
  Timer,
  Activity,
  AlertTriangle,
  Car,
  Truck,
  Bike,
  X,
  Check
} from 'lucide-react';
import DashboardHeader from '../../components/DashboardHeader';
import { TrafficSimulation } from '../../components/TrafficSimulation';

const TrafficSignal = ({ laneStatus }) => {
  return (
    <div className="flex flex-col items-center justify-center p-3 bg-gray-900 rounded-xl space-y-3 shadow-inner min-w-[80px]">
      <div className={`w-8 h-8 rounded-full shadow-lg transition-all duration-300 ${laneStatus === 'red' ? 'bg-red-500 ring-4 ring-red-900 animate-pulse' : 'bg-red-950 opacity-30'}`}></div>
      <div className={`w-8 h-8 rounded-full shadow-lg transition-all duration-300 ${laneStatus === 'yellow' ? 'bg-yellow-400 ring-4 ring-yellow-800 animate-pulse' : 'bg-yellow-950 opacity-30'}`}></div>
      <div className={`w-8 h-8 rounded-full shadow-lg transition-all duration-300 ${laneStatus === 'green' ? 'bg-green-500 ring-4 ring-green-900 animate-pulse' : 'bg-green-950 opacity-30'}`}></div>
    </div>
  );
};

const TrafficPanel = ({ laneNumber, videoUrl, boxes, onVideoUpload, isUploading }) => {
  const [density, setDensity] = useState(Math.floor(Math.random() * 40) + 30);
  const [ambulance, setAmbulance] = useState(Math.random() > 0.8 ? 'Yes' : 'No');
  const [signal, setSignal] = useState('green');
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const cycleSignal = () => {
      setSignal('green');
      setTimeout(() => setSignal('yellow'), 7000);
      setTimeout(() => setSignal('red'), 10000);
    };

    const intervalId = setInterval(cycleSignal, 20000);
    cycleSignal(); // Initial call
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDensity(prev => Math.max(0, Math.min(100, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVideoUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      onVideoUpload(laneNumber, url);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-500 h-full min-h-[400px]">
      {/* Top Banner */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
        <h3 className="font-bold text-gray-700 flex items-center gap-2">
          <Video size={18} className="text-blue-500" />
          Lane {laneNumber} - Live Feed
        </h3>
        <span className="text-[10px] uppercase font-bold text-white bg-red-500 px-2 py-1 rounded-full animate-pulse">
          Live
        </span>
      </div>

      <div className="flex flex-1 p-4 gap-4 min-h-0">
        {/* Visual Feed */}
        <div className="relative flex-1 bg-gray-900 rounded-xl overflow-hidden group min-h-0">
          {videoUrl ? (
            <video
              ref={videoRef}
              src={videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover rounded-xl"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800 rounded-xl">
              <Video size={48} className="text-gray-600 mb-3" />
              <span className="text-gray-500 text-sm text-center">No video uploaded</span>
              <button
                onClick={triggerFileInput}
                disabled={isUploading}
                className="mt-3 px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
              >
                {isUploading ? 'Uploading...' : 'Upload Video'}
              </button>
            </div>
          )}

          {/* AI Overlays */}
          {videoUrl && boxes.map((box, idx) => (
            <div
              key={idx}
              className={`absolute border-2 ${box.color} p-1 opacity-80 group-hover:opacity-100 transition-opacity`}
              style={{
                top: box.top,
                left: box.left,
                width: box.width,
                height: box.height
              }}
            >
              <span className={`absolute -top-6 left-0 ${box.bgColor} text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-sm whitespace-nowrap`}>
                {box.type === 'Car' && <Car size={10} />}
                {box.type === 'Truck' && <Truck size={10} />}
                {box.type === 'Bus' && <Truck size={10} />}
                {box.type === 'Motorcycle' && <Bike size={10} />}
                {box.type} [{box.confidence}%]
              </span>
            </div>
          ))}

          {/* Scanner Overlay Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/10 to-transparent h-10 w-full animate-scan pointer-events-none"></div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            className="hidden"
          />
        </div>

        {/* Signal Sidebar */}
        <div className="flex items-center justify-center flex-shrink-0">
          <TrafficSignal laneStatus={signal} />
        </div>
      </div>

      {/* Stats Footer */}
      <div className="px-5 py-4 bg-gray-50 grid grid-cols-3 gap-4 border-t border-gray-100 flex-shrink-0">
        <div className="flex flex-col items-center text-center">
          <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider mb-1">Density</span>
          <div className="flex items-center gap-2">
            <span className={`text-xl font-black ${density > 70 ? 'text-red-500' : density > 40 ? 'text-yellow-500' : 'text-green-500'}`}>
              {density}%
            </span>
            <Activity size={16} className="text-gray-300 flex-shrink-0" />
          </div>
        </div>
        <div className="flex flex-col items-center text-center">
          <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider mb-1">Ambulance</span>
          <div className="flex items-center gap-2">
            <span className={`text-xl font-black ${ambulance === 'Yes' ? 'text-blue-500 animate-bounce' : 'text-gray-700'}`}>
              {ambulance}
            </span>
            <AlertTriangle size={16} className={ambulance === 'Yes' ? 'text-blue-500' : 'text-gray-300'} />
          </div>
        </div>
        <div className="flex flex-col items-center text-center">
          <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider mb-1">Local Time</span>
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-gray-700 font-mono">
              {time}
            </span>
            <Timer size={16} className="text-gray-300 flex-shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
};

const LiveTrafficDashboard = () => {
  const navigate = useNavigate();
  const [laneVideos, setLaneVideos] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedLane, setSelectedLane] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [predictionLoading, setPredictionLoading] = useState(false);
  const [simulationIntensity, setSimulationIntensity] = useState(50);

  const handleVideoUpload = (laneNumber, videoUrl) => {
    setLaneVideos(prev => ({ ...prev, [laneNumber]: videoUrl }));
  };

  const handleBulkUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'video/*';
    input.max = 4;

    input.onchange = (event) => {
      const files = Array.from(event.target.files).slice(0, 4);
      const newVideos = {};

      files.forEach((file, index) => {
        const laneNumber = index + 1;
        if (file.type.startsWith('video/')) {
          newVideos[laneNumber] = URL.createObjectURL(file);
        }
      });

      setLaneVideos(prev => ({ ...prev, ...newVideos }));
      setShowUploadModal(false);
    };

    input.click();
  };

  const fetchPrediction = async () => {
    try {
      setPredictionLoading(true);
      const response = await fetch('/api/prediction');
      if (!response.ok) throw new Error('Prediction API failed');
      const data = await response.json();
      // Adjust prediction influence by simulation intensity
      const intensityFactor = 1 + (simulationIntensity - 50) / 200;
      setPrediction({
        ...data,
        '30min': Math.min(100, Math.max(0, Math.round(data['30min'] * intensityFactor))),
        '60min': Math.min(100, Math.max(0, Math.round(data['60min'] * intensityFactor))),
      });
    } catch (error) {
      console.error('Error fetching AI prediction:', error);
      setPrediction({
        '30min': 55,
        '60min': 65,
        confidence: 0.72,
        factors: ['Fallback historic patterns', 'Busy events', 'Simulated conditions'],
        recommendation: 'Using fallback prediction values. Verify data source connectivity.'
      });
    } finally {
      setPredictionLoading(false);
    }
  };

  useEffect(() => {
    fetchPrediction();
    const interval = setInterval(fetchPrediction, 15000);
    return () => clearInterval(interval);
  }, [simulationIntensity]);

  // Simulated AI Bounding Boxes
  const lane1Boxes = [
    { type: 'Car', top: '20%', left: '15%', width: '30%', height: '20%', confidence: 98, color: 'border-green-500', bgColor: 'bg-green-500' },
    { type: 'Bus', top: '50%', left: '50%', width: '40%', height: '35%', confidence: 94, color: 'border-blue-500', bgColor: 'bg-blue-500' }
  ];
  const lane2Boxes = [
    { type: 'Motorcycle', top: '30%', left: '40%', width: '15%', height: '15%', confidence: 89, color: 'border-yellow-500', bgColor: 'bg-yellow-500' },
    { type: 'Car', top: '60%', left: '10%', width: '25%', height: '25%', confidence: 97, color: 'border-green-500', bgColor: 'bg-green-500' }
  ];
  const lane3Boxes = [
    { type: 'Truck', top: '10%', left: '10%', width: '45%', height: '40%', confidence: 91, color: 'border-red-500', bgColor: 'bg-red-500' },
    { type: 'Car', top: '55%', left: '60%', width: '20%', height: '20%', confidence: 95, color: 'border-green-500', bgColor: 'bg-green-500' }
  ];
  const lane4Boxes = [
    { type: 'Car', top: '40%', left: '20%', width: '30%', height: '20%', confidence: 99, color: 'border-green-500', bgColor: 'bg-green-500' },
    { type: 'Car', top: '15%', left: '60%', width: '25%', height: '25%', confidence: 96, color: 'border-green-500', bgColor: 'bg-green-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <DashboardHeader role="management" />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto py-12 px-8 text-center bg-white border-b border-gray-200">
        <h1 className="text-5xl font-black text-gray-900 tracking-tight mb-2 flex items-center justify-center gap-4">
          <Activity className="text-blue-600 w-12 h-12" />
          Live Traffic Dashboard
        </h1>
        <p className="text-gray-500 font-medium">Smart City Autonomous Management Interface v2.4.0</p>
      </div>

      {/* Simulation + Prediction Widgets */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrafficSimulation />
          </div>
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-cyan-400">🤖 AI Prediction</h2>
              <span className="text-xs text-gray-300">Updated every 15s</span>
            </div>

            <div className="space-y-3 mb-4">
              <label className="text-sm text-gray-300">Simulation Intensity ({simulationIntensity}%)</label>
              <input
                type="range"
                min={20}
                max={120}
                value={simulationIntensity}
                onChange={(e) => setSimulationIntensity(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {predictionLoading && (
              <div className="text-center text-gray-400 py-8">Loading prediction...</div>
            )}

            {!predictionLoading && prediction && (
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-300">30 min</span>
                  <span className="text-cyan-400 font-bold">{prediction['30min']}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">60 min</span>
                  <span className="text-cyan-400 font-bold">{prediction['60min']}%</span>
                </div>
                <div className="text-sm text-gray-300">Confidence: {(prediction.confidence * 100).toFixed(0)}%</div>
                <div className="text-sm text-green-300">{prediction.recommendation}</div>
                <div className="text-xs text-gray-400">Factors: {prediction.factors.join(', ')}</div>
              </div>
            )}

            <button
              onClick={fetchPrediction}
              className="mt-6 w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all"
            >
              Refresh AI Prediction
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Grid - Fixed 2x2 Layout */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6 lg:gap-8 auto-rows-fr">
          <div className="h-full min-h-[400px]">
            <TrafficPanel
              laneNumber={1}
              videoUrl={laneVideos[1]}
              boxes={lane1Boxes}
              onVideoUpload={handleVideoUpload}
              isUploading={isUploading}
            />
          </div>
          <div className="h-full min-h-[400px]">
            <TrafficPanel
              laneNumber={2}
              videoUrl={laneVideos[2]}
              boxes={lane2Boxes}
              onVideoUpload={handleVideoUpload}
              isUploading={isUploading}
            />
          </div>
          <div className="h-full min-h-[400px]">
            <TrafficPanel
              laneNumber={3}
              videoUrl={laneVideos[3]}
              boxes={lane3Boxes}
              onVideoUpload={handleVideoUpload}
              isUploading={isUploading}
            />
          </div>
          <div className="h-full min-h-[400px]">
            <TrafficPanel
              laneNumber={4}
              videoUrl={laneVideos[4]}
              boxes={lane4Boxes}
              onVideoUpload={handleVideoUpload}
              isUploading={isUploading}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-6 py-8 px-8 border-t border-gray-200 bg-white">
        <button className="flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-900 font-black px-8 py-4 rounded-2xl shadow-lg border border-gray-200 transition-all hover:scale-105 group">
          <BarChart3 className="text-blue-500 group-hover:rotate-12 transition-transform" />
          View Analysis
        </button>
        <button
          onClick={handleBulkUpload}
          className="flex items-center gap-3 bg-gray-900 hover:bg-black text-white font-black px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-105 group"
        >
          <Upload className="text-green-500 group-hover:-translate-y-1 transition-transform" />
          Upload New Videos
        </button>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(500%); }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}} />
    </div>
  );
};

export default LiveTrafficDashboard;
