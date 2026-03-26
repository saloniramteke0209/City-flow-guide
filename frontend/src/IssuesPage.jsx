import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Navigation, MapPin, Car, Fuel, Hospital, Shield, User, Droplet, Edit2, MessageCircle, Share2 } from 'lucide-react';
import EmergencyNav from './components/navbars/EmergencyNav';

function IssuesPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [currentLocation, setCurrentLocation] = useState('Getting location...');
  const [emergencyInfo, setEmergencyInfo] = useState({
    name: 'John Doe',
    bloodGroup: 'O+',
    medicalCondition: 'Diabetes Type 2',
    emergencyContact: 'Jane Doe',
    emergencyNumber: '+91 9876543210'
  });

  // Get current location on mount
  useEffect(() => {
    // Hardcode location for now
    setCurrentLocation('Mumbai, Maharashtra');
    
    // Original GPS code (commented out)
    /*
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation('Mumbai, Maharashtra');
        },
        (error) => {
          setCurrentLocation('Location unavailable');
        }
      );
    }
    */
  }, []);

  // Emergency call functions - NO confirmations
  const callPolice = () => {
    window.location.href = 'tel:100';
  };

  const callAmbulance = () => {
    window.location.href = 'tel:108';
  };

  const callFireBrigade = () => {
    window.location.href = 'tel:101';
  };

  const sendSOS = () => {
    // Send SOS message with location
    const message = `🚨 EMERGENCY! I need help immediately. My location: ${currentLocation}. Please contact emergency services.`;
    
    // In a real app, this would send SMS to saved contacts
    if (navigator.share) {
      navigator.share({
        title: 'EMERGENCY SOS',
        text: message
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(message);
      alert('SOS message copied to clipboard! Share with emergency contacts.');
    }
  };

  const shareLocation = () => {
    const locationLink = `https://maps.google.com/?q=${currentLocation}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Location',
        text: `My current location: ${currentLocation}`,
        url: locationLink
      });
    } else {
      navigator.clipboard.writeText(locationLink);
      alert('Location link copied to clipboard!');
    }
  };

  const findNearest = (type) => {
    // In a real app, this would open maps with nearest locations
    const searchQuery = `nearest ${type} near ${currentLocation}`;
    window.open(`https://maps.google.com/?q=${encodeURIComponent(searchQuery)}`, '_blank');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dark gradient background with scanline texture */}
      <div className="fixed inset-0">
        {/* Base gradient */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&q=80')"
          }}
        ></div>
        
        {/* Subtle red scanline texture overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,0,0,0.03) 2px, rgba(255,0,0,0.03) 4px)',
            animation: 'scanlines 8s linear infinite'
          }}
        ></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Compact Header */}
        <header className="relative z-10 p-4">
          <div className="text-center py-4">
            <p className="text-white/60 text-sm">📍 Mumbai, Maharashtra</p>
            <h1 className="text-4xl font-black text-white tracking-widest">
              🚨 EMERGENCY
            </h1>
            <p className="text-white/50 text-sm">Tap once — help is on the way</p>
          </div>
          
          {/* Location Pill Badge - Top Center */}
          <div className="flex justify-center mt-2">
            <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-full px-4 py-2 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-red-400" />
              <span className="text-white text-sm font-medium">{currentLocation}</span>
            </div>
          </div>
        </header>

        {/* Section 1 - Emergency Call Buttons (Compact Cards) */}
        <div className="px-4 mb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {/* Police Button - Compact Card */}
            <button
              onClick={callPolice}
              className="group relative h-40 bg-white/10 backdrop-blur-md border-2 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ maxHeight: '160px' }}
            >
              <div className="relative z-10">
                <Shield className="w-8 h-8 text-blue-400 mb-2" />
                <div className="text-white font-bold text-lg">Police</div>
                <div className="text-blue-300 text-sm">100</div>
              </div>
            </button>

            {/* Ambulance Button - Compact Card */}
            <button
              onClick={callAmbulance}
              className="group relative h-40 bg-white/10 backdrop-blur-md border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ maxHeight: '160px' }}
            >
              <div className="relative z-10">
                <Hospital className="w-8 h-8 text-red-400 mb-2" />
                <div className="text-white font-bold text-lg">Ambulance</div>
                <div className="text-red-300 text-sm">108</div>
              </div>
            </button>

            {/* Fire Brigade Button - Compact Card */}
            <button
              onClick={callFireBrigade}
              className="group relative h-40 bg-white/10 backdrop-blur-md border-2 border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)] rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ maxHeight: '160px' }}
            >
              <div className="relative z-10">
                <div className="text-2xl mb-2">🚒</div>
                <div className="text-white font-bold text-lg">Fire</div>
                <div className="text-orange-300 text-sm">101</div>
              </div>
            </button>
          </div>
        </div>

        {/* Section 2 - SOS Button (Most Prominent) */}
        <div className="flex flex-col items-center justify-center my-4">
          <div className="sos-button">SOS</div>
          <p className="text-white/50 text-sm mt-2">
            Sends location to emergency contacts
          </p>
        </div>

        {/* Section 3 - Quick Action Cards (2x2 Grid) */}
        <div className="px-4 mb-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {/* Nearest Hospital */}
            <button
              onClick={() => findNearest('hospital')}
              className="h-20 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300 relative overflow-hidden border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]"
            >
              <div className="relative z-10">
                <Hospital className="w-8 h-8 text-white mb-1" />
                <span className="text-white text-xs font-medium">Hospital</span>
              </div>
            </button>

            {/* Nearest Police Station */}
            <button
              onClick={() => findNearest('police station')}
              className="h-20 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300 relative overflow-hidden border-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
            >
              <div className="relative z-10">
                <Shield className="w-8 h-8 text-white mb-1" />
                <span className="text-white text-xs font-medium">Police</span>
              </div>
            </button>

            {/* Nearest Fuel */}
            <button
              onClick={() => findNearest('petrol pump')}
              className="h-20 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300 relative overflow-hidden border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.3)]"
            >
              <div className="relative z-10">
                <Fuel className="w-8 h-8 text-white mb-1" />
                <span className="text-white text-xs font-medium">Fuel</span>
              </div>
            </button>

            {/* Vehicle Breakdown */}
            <button
              onClick={() => findNearest('roadside assistance')}
              className="h-20 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300 relative overflow-hidden border-orange-500/50 shadow-[0_0_10px_rgba(249,115,22,0.3)]"
            >
              <div className="relative z-10">
                <Car className="w-8 h-8 text-white mb-1" />
                <span className="text-white text-xs font-medium">Breakdown</span>
              </div>
            </button>
          </div>
        </div>

        {/* Section 4 - Location + Share Row */}
        <div className="px-4 mb-4">
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {/* Send SOS SMS */}
            <button
              onClick={sendSOS}
              className="bg-red-500/30 backdrop-blur-md border border-red-500 text-white rounded-full px-6 py-3 flex items-center justify-center space-x-2 hover:bg-red-500/40 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 text-white" />
              <span className="text-white text-sm font-medium">Send SOS SMS</span>
            </button>

            {/* Share Location */}
            <button
              onClick={shareLocation}
              className="bg-cyan-500/30 backdrop-blur-md border border-cyan-500 text-white rounded-full px-6 py-3 flex items-center justify-center space-x-2 hover:bg-cyan-500/40 transition-all duration-300"
            >
              <Share2 className="w-5 h-5 text-white" />
              <span className="text-white text-sm font-medium">Share Location</span>
            </button>
          </div>
        </div>

        {/* Section 5 - Emergency Info Strip (Bottom) */}
        <div className="px-4 pb-4">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-3 mx-4">
            <div className="flex justify-between items-center text-white text-sm">
              <span>📛 Rahul Sharma</span>
              <span>🩸 B+</span>
              <span>📞 9876543210</span>
              <button className="text-cyan-400 text-xs">Edit</button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(10px); }
        }
        
        @keyframes sosPulse {
          0% { box-shadow: 0 0 0 0 rgba(220,38,38,0.7); }
          70% { box-shadow: 0 0 0 25px rgba(220,38,38,0); }
          100% { box-shadow: 0 0 0 0 rgba(220,38,38,0); }
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(220,38,38,0.7); }
          70% { box-shadow: 0 0 0 25px rgba(220,38,38,0); }
          100% { box-shadow: 0 0 0 0 rgba(220,38,38,0); }
        }
        
        .sos-button {
          animation: pulse 2s infinite;
          box-shadow: 0 0 0 0 rgba(220,38,38,0.7);
          background: rgba(220,38,38,0.3);
          backdrop-filter: blur(8px);
          border: 2px solid rgba(220,38,38,0.8);
          border-radius: 50%;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: bold;
          color: white;
        }
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
      
      {/* Emergency Navigation */}
      <EmergencyNav />
    </div>
  );
}

export default IssuesPage;
