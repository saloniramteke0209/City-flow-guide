import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, AlertTriangle, Clock, CheckCircle } from 'lucide-react';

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

const NotificationNav = () => {
  return (
    <div className="fixed bottom-0 w-full backdrop-blur-lg bg-black/40 border-t border-white/20 z-50">
      <div className="flex justify-around items-center py-3">
        <NavButton icon="🏠" label="Home" to="/home" />
        <NavButton icon="🔴" label="Urgent" onClick={() => {
          // Filter urgent notifications
          window.dispatchEvent(new CustomEvent('filterUrgent'));
        }} />
        <NavButton icon="🟡" label="Pending" onClick={() => {
          // Filter pending notifications
          window.dispatchEvent(new CustomEvent('filterPending'));
        }} />
        <NavButton icon="✅" label="Done" onClick={() => {
          // Filter resolved notifications
          window.dispatchEvent(new CustomEvent('filterDone'));
        }} />
      </div>
    </div>
  );
};

export default NotificationNav;
