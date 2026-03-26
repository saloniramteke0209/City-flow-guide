import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MapPin, RotateCcw, Eye } from 'lucide-react';

const NavButton = ({ icon, label, to, onClick, active }) => {
  const navigate = useNavigate();
  
  return (
    <button
      onClick={onClick || (() => navigate(to))}
      className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all
        ${active
          ? 'text-cyan-400 bg-white/10'
          : 'text-white/50 hover:text-white'
        }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

const RouteNav = () => {
  return (
    <div className="fixed bottom-0 w-full backdrop-blur-lg bg-black/40 border-t border-white/20 z-50">
      <div className="flex justify-around items-center py-3">
        <NavButton icon="🏠" label="Home" to="/home" />
        <NavButton icon="📍" label="My Location" onClick={() => {
          // Center map on user location
          window.dispatchEvent(new CustomEvent('centerOnUserLocation'));
        }} />
        <NavButton icon="🔄" label="Reset" onClick={() => {
          // Clear route
          window.dispatchEvent(new CustomEvent('clearRoute'));
        }} />
        <NavButton icon="🚦" label="Traffic" onClick={() => {
          // Toggle traffic layer
          window.dispatchEvent(new CustomEvent('toggleTraffic'));
        }} />
      </div>
    </div>
  );
};

export default RouteNav;
