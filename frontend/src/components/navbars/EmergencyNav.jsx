import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, MapPin, Edit2, Phone } from 'lucide-react';

const NavButton = ({ icon, label, to, onClick, active }) => (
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

const EmergencyNav = () => {
  return (
    <div className="fixed bottom-0 w-full backdrop-blur-lg bg-black/40 border-t border-white/20 z-50">
      <div className="flex justify-around items-center py-3">
        <NavButton icon="🏠" label="Home" to="/home" />
        <NavButton icon="📍" label="Share Location" onClick={() => {
          // Share current location
          if (navigator.share) {
            navigator.share({
              title: 'Emergency Location',
              text: 'My current location: Mumbai, Maharashtra',
            });
          }
        }} />
        <NavButton icon="👤" label="Edit Info" onClick={() => {
          // Open edit emergency info modal
          window.dispatchEvent(new CustomEvent('editEmergencyInfo'));
        }} />
        <NavButton icon="📞" label="Contacts" onClick={() => {
          // Show emergency contacts
          window.dispatchEvent(new CustomEvent('showEmergencyContacts'));
        }} />
      </div>
    </div>
  );
};

export default EmergencyNav;
