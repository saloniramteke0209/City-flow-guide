import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Navigation, MapPin, Car, Fuel, Hospital, Shield, User, Droplet, Pill, Edit2, MessageCircle, Share2 } from 'lucide-react';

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
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you'd reverse geocode this to get address
          setCurrentLocation('Mumbai, Maharashtra');
        },
        (error) => {
          setCurrentLocation('Location unavailable');
        }
      );
    }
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
      {/* Dark cinematic background with city/night road overlay */}
      <div className="fixed inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-black to-red-900"></div>
        
        {/* Subtle city/night road image overlay */}
        <div 
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.1.0&auto=format&fit=crop&w=2070&q=80)'
          }}
        ></div>
        
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Cinematic scanline effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            animation: 'scanlines 8s linear infinite'
          }}></div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="relative z-10 p-4">
          <div className="flex items-center justify-between">
            {/* Back Button - Ghost style */}
            <button
              onClick={() => navigate('/home')}
              className="p-2 text-white/50 hover:text-white transition-all duration-300 border border-white/20 rounded-lg hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            
            {/* Location Badge */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1 flex items-center space-x-2">
              <MapPin className="w-3 h-3 text-red-400" />
              <span className="text-white/80 text-xs font-medium">{currentLocation}</span>
            </div>
            
            {/* Empty space for balance */}
            <div className="w-9"></div>
          </div>
          
          {/* Title Section */}
          <div className="text-center px-4 pt-4 pb-8">
            <h1 className="text-5xl font-black text-white mb-2 relative">
              🚨 EMERGENCY
              {/* Glowing red text effect */}
              <div className="absolute inset-0 text-red-500 blur-xl animate-pulse"></div>
            </h1>
            <p className="text-white/60 text-sm font-light tracking-wide">Tap once — help is on the way</p>
          </div>
        </header>

        {/* Emergency Call Buttons - Compact Cards */}
        <div className="px-4 mb-8">
          <div className="grid grid-cols-3 gap-4">
            {/* Police Button */}
            <button
              onClick={callPolice}
              className="aspect-square bg-blue-600/20 backdrop-blur-sm border-2 border-blue-500/50 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 relative overflow-hidden transition-all duration-300 hover:scale-105"
            >
              {/* Neon glow border */}
              <div className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-md"></div>
              <div className="relative z-10">
                <Shield className="w-8 h-8 text-blue-400 mb-2" />
                <div className="text-white font-bold text-sm">Police</div>
                <div className="text-blue-300 text-xs">100</div>
              </div>
            </button>

            {/* Ambulance Button */}
            <button
              onClick={callAmbulance}
              className="aspect-square bg-red-600/20 backdrop-blur-sm border-2 border-red-500/50 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 relative overflow-hidden transition-all duration-300 hover:scale-105"
            >
              {/* Neon glow border */}
              <div className="absolute inset-0 rounded-2xl bg-red-500/20 blur-md"></div>
              <div className="relative z-10">
                <Hospital className="w-8 h-8 text-red-400 mb-2" />
                <div className="text-white font-bold text-sm">Ambulance</div>
                <div className="text-red-300 text-xs">108</div>
              </div>
            </button>

            {/* Fire Brigade Button */}
            <button
              onClick={callFireBrigade}
              className="aspect-square bg-orange-600/20 backdrop-blur-sm border-2 border-orange-500/50 rounded-2xl p-4 flex flex-col items-center justify-center space-y-2 relative overflow-hidden transition-all duration-300 hover:scale-105"
            >
              {/* Neon glow border */}
              <div className="absolute inset-0 rounded-2xl bg-orange-500/20 blur-md"></div>
              <div className="relative z-10">
                <div className="text-2xl mb-2">🚒</div>
                <div className="text-white font-bold text-sm">Fire</div>
                <div className="text-orange-300 text-xs">101</div>
              </div>
            </button>
          </div>
        </div>

        {/* Hero SOS Button - Center */}
        <div className="flex-1 flex items-center justify-center px-4 mb-8">
          <div className="relative">
            {/* Pulsing glow rings */}
            <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl animate-ping"></div>
            <div className="absolute inset-0 rounded-full bg-red-500/30 blur-lg animate-ping animation-delay-200"></div>
            
            {/* Main SOS Button */}
            <button
              onClick={sendSOS}
              className="relative w-32 h-32 bg-red-600/30 backdrop-blur-sm border-2 border-red-500 rounded-full flex flex-col items-center justify-center space-y-1 hover:scale-105 transition-all duration-300"
            >
              <div className="text-3xl font-black text-white">SOS</div>
              <div className="text-xs text-white/80">Tap for help</div>
            </button>
          </div>
          
          {/* SOS Description */}
          <div className="text-center mt-4">
            <p className="text-white/60 text-xs">Sends location to emergency contacts</p>
          </div>
        </div>

        {/* Quick Action Cards - 2x2 Grid */}
        <div className="px-4 mb-6">
          <div className="grid grid-cols-2 gap-3">
            {/* Vehicle Breakdown */}
            <button
              onClick={() => findNearest('roadside assistance')}
              className="aspect-square bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300"
            >
              <Car className="w-5 h-5 text-white/80" />
              <span className="text-white text-xs font-medium">Breakdown</span>
            </button>

            {/* Nearest Hospital */}
            <button
              onClick={() => findNearest('hospital')}
              className="aspect-square bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300"
            >
              <Hospital className="w-5 h-5 text-white/80" />
              <span className="text-white text-xs font-medium">Hospital</span>
            </button>

            {/* Nearest Police */}
            <button
              onClick={() => findNearest('police station')}
              className="aspect-square bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300"
            >
              <Shield className="w-5 h-5 text-white/80" />
              <span className="text-white text-xs font-medium">Police</span>
            </button>

            {/* Nearest Fuel */}
            <button
              onClick={() => findNearest('petrol pump')}
              className="aspect-square bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex flex-col items-center justify-center space-y-1 hover:bg-white/20 transition-all duration-300"
            >
              <Fuel className="w-5 h-5 text-white/80" />
              <span className="text-white text-xs font-medium">Fuel</span>
            </button>
          </div>
        </div>

        {/* Location Share Row - Pill Buttons */}
        <div className="px-4 mb-6">
          <div className="grid grid-cols-2 gap-3">
            {/* Send SOS SMS */}
            <button
              onClick={sendSOS}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 flex items-center justify-center space-x-2 hover:bg-white/20 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 text-white/80" />
              <span className="text-white text-sm font-medium">Send SOS SMS</span>
            </button>

            {/* Share Location */}
            <button
              onClick={shareLocation}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 flex items-center justify-center space-x-2 hover:bg-white/20 transition-all duration-300"
            >
              <Share2 className="w-4 h-4 text-white/80" />
              <span className="text-white text-sm font-medium">Share Location</span>
            </button>
          </div>
        </div>

        {/* Emergency Info Strip - Bottom */}
        <div className="px-4 pb-6">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-white/80 text-sm">
                <span className="flex items-center space-x-1">
                  <User className="w-3 h-3" />
                  <span>{emergencyInfo.name}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Droplet className="w-3 h-3 text-red-400" />
                  <span>{emergencyInfo.bloodGroup}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Phone className="w-3 h-3" />
                  <span>{emergencyInfo.emergencyContact}</span>
                </span>
              </div>
              <button className="text-white/60 hover:text-white transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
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
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </div>
  );
}

export default IssuesPage;
