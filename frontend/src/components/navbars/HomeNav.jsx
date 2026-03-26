import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Route, BarChart3, AlertTriangle, Bell } from 'lucide-react';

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

const HomeNav = () => {
  return (
    <div className="fixed bottom-0 w-full backdrop-blur-lg bg-black/40 border-t border-white/20 z-50">
      <div className="flex justify-around items-center py-3">
        <NavButton icon="🗺️" label="Route" to="/route" />
        <NavButton icon="📊" label="Dashboard" to="/dashboard" active={true} />
        <NavButton icon="🔔" label="Alerts" to="/notifications" />
        <NavButton icon="🚨" label="Emergency" to="/emergency" />
      </div>
    </div>
  );
};

export default HomeNav;
