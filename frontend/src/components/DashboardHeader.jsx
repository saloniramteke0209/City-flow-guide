import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  LogOut, 
  Shield, 
  Navigation,
  Activity
} from 'lucide-react';

const DashboardHeader = ({ role = 'management', title = 'TrafficFlow AI' }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    // Clear specific tokens if any
    localStorage.removeItem('managementToken');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const goHome = () => {
    if (role === 'management') {
      navigate('/management-home');
    } else {
      navigate('/commuter-dashboard');
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-4 cursor-pointer" onClick={goHome}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
              role === 'management' 
                ? 'bg-gradient-to-br from-blue-600 to-indigo-700 shadow-blue-500/20' 
                : 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-cyan-500/20'
            }`}>
              {role === 'management' ? (
                <Shield className="text-white" size={28} />
              ) : (
                <Navigation className="text-white" size={28} />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tighter leading-none">{title}</h1>
              <p className="text-[10px] uppercase font-black tracking-[0.3em] text-cyan-400 mt-1">
                {role === 'management' ? 'Control System' : 'Commuter Portal'}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={goHome}
              className="group flex items-center space-x-2 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 active:scale-95 translate-y-0 hover:-translate-y-1"
            >
              <Home className="text-cyan-400 group-hover:scale-110 transition-transform" size={20} />
              <span className="text-white font-bold text-sm">Back Home</span>
            </button>

            <button
              onClick={handleLogout}
              className="group flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-red-500/10 to-red-600/10 hover:from-red-500 hover:to-red-600 border border-red-500/20 hover:border-red-500 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.3)] active:scale-95 translate-y-0 hover:-translate-y-1"
            >
              <LogOut className="text-red-400 group-hover:text-white transition-colors group-hover:translate-x-1" size={20} />
              <span className="text-red-400 group-hover:text-white font-bold text-sm transition-colors">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
