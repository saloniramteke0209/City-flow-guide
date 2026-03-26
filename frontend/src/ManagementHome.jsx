import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  AlertTriangle,
  Clock,
  Activity,
  LogOut,
  Bell,
  Settings,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  BarChart3,
  Shield,
  Navigation,
  FileText,
  Calendar,
  Radio,
  Car,
  UserCheck,
  ChevronDown,
  User,
  PlusCircle,
  LayoutDashboard
} from 'lucide-react';
import DashboardHeader from './components/DashboardHeader';

const ManagementHome = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedLocation, setSelectedLocation] = useState('Pune');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [currentShift, setCurrentShift] = useState('Morning');
  const [currentDepartment, setCurrentDepartment] = useState('Traffic Control');
  const [currentDutyZone, setCurrentDutyZone] = useState('Zone A');
  const [shiftStartTime, setShiftStartTime] = useState(new Date());
  const [lanes, setLanes] = useState([
    { id: 'L1', name: 'Lane 1 - North', road: 'Main Street', status: 'open', trafficLevel: 'medium', vehicles: 45, action: '', notes: '' },
    { id: 'L2', name: 'Lane 2 - North', road: 'Main Street', status: 'open', trafficLevel: 'high', vehicles: 62, action: '', notes: '' },
    { id: 'L3', name: 'Lane 1 - South', road: 'Main Street', status: 'open', trafficLevel: 'low', vehicles: 28, action: '', notes: '' },
    { id: 'L4', name: 'Lane 2 - South', road: 'Main Street', status: 'blocked', trafficLevel: 'closed', vehicles: 0, action: 'Road Construction', notes: 'Construction work ongoing until 5:00 PM' },
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('managementToken');

      if (!token) {
        console.log('No management token found, redirecting to login');
        setError('Please log in to access the management dashboard');
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
        return;
      }

      const response = await fetch(`${API_BASE}/api/management/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          console.log('Token invalid/expired, redirecting to login');
          localStorage.removeItem('managementToken');
          localStorage.removeItem('managementData');
          setError('Session expired. Please log in again.');
          setTimeout(() => {
            window.location.href = '/login';
          }, 2000);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Dashboard data received:', data);
      setDashboardData(data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      setError('Failed to fetch dashboard data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const getDynamicGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getTrafficPercentage = () => {
    const hour = currentTime.getHours();
    if (hour >= 8 && hour <= 10) return 85;
    if (hour >= 17 && hour <= 19) return 92;
    if (hour >= 11 && hour <= 16) return 65;
    return 35;
  };

  const calculateShiftTimer = () => {
    const now = new Date();
    const shiftEnd = new Date(shiftStartTime);
    shiftEnd.setHours(shiftStartTime.getHours() + 8);
    const diff = shiftEnd - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  const locations = ['Pune', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'];

  const handleLogout = () => {
    localStorage.removeItem('managementToken');
    localStorage.removeItem('managementData');
    navigate('/login');
  };

  const handleIncidentAction = (action, incidentId) => {
    console.log(`${action} incident ${incidentId}`);
  };

  const handleLaneAction = (laneId, action) => {
    setLanes(lanes.map(lane => {
      if (lane.id === laneId) {
        if (action === 'block') {
          return { ...lane, status: 'blocked', trafficLevel: 'closed', vehicles: 0 };
        } else if (action === 'release') {
          return { ...lane, status: 'open', trafficLevel: 'low', vehicles: 0 };
        }
      }
      return lane;
    }));
  };

  const handleLaneNote = (laneId, noteText, actionType) => {
    setLanes(lanes.map(lane => {
      if (lane.id === laneId) {
        return { ...lane, notes: noteText, action: actionType };
      }
      return lane;
    }));
  };

  const filteredIncidents = dashboardData?.recentIncidents?.filter(incident =>
    incident.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    incident.location.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Management Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 border border-white/20">
          <div className="text-center">
            <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
            <p className="text-gray-300 mb-4">{error}</p>
            <div className="space-y-3">
              <button
                onClick={() => window.location.href = '/login'}
                className="w-full backdrop-blur-md bg-white/20 border border-white/30 text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-colors font-medium"
              >
                Go to Login
              </button>
              <button
                onClick={fetchDashboardData}
                className="w-full backdrop-blur-md bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-500/30 transition-colors font-medium"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay — MUST be here */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* All content MUST be inside this */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Glass Header */}
        <DashboardHeader role="management" />

        {/* Live Stats Strip at top */}
        <div className="backdrop-blur-md bg-black/30 border-b border-white/20 px-6 py-2">
          <div className="flex gap-6 justify-center text-sm">
            <span className="text-cyan-400">🚗 1,240</span>
            <span className="text-white/30">|</span>
            <span className="text-red-400">🔴 3 Zones</span>
            <span className="text-white/30">|</span>
            <span className="text-green-400">✅ 18/22</span>
            <span className="text-white/30">|</span>
            <span className="text-yellow-400">⚠️ 12</span>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          {/* Header Card Redesign */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-black text-white mb-2">
                  {getDynamicGreeting()}, Traffic Controller! 👋
                </h2>
                <p className="text-cyan-400 text-lg mb-4">Real-time traffic monitoring system</p>
                <div className="flex items-center space-x-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 border border-green-500 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                    System Operational
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 border border-blue-500 text-blue-400">
                    <Users className="w-3 h-3 mr-1" />
                    Staff Active
                  </span>
                </div>
              </div>

              {/* Traffic Level Gauge */}
              <div className="flex flex-col items-center">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#10b981"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - getTrafficPercentage() / 100)}`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-black text-green-400">{getTrafficPercentage()}%</div>
                    </div>
                  </div>
                </div>
                <div className="text-white text-sm mt-2">Traffic Level</div>
              </div>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {/* New Incident - Red Theme */}
            <div
              onClick={() => navigate('/new-incident')}
              className="group relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-[32px] p-8 text-center hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-red-500/10 blur-[40px] rounded-full group-hover:bg-red-500/20 transition-all" />
              <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/20 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <PlusCircle className="text-white" size={32} />
              </div>
              <p className="text-xl font-black text-white mb-2">New Incident</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Report Violation</p>
            </div>

            {/* Analytics - Cyan Theme */}
            <div
              onClick={() => navigate('/analytics')}
              className="group relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-[32px] p-8 text-center hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-cyan-500/10 blur-[40px] rounded-full group-hover:bg-cyan-500/20 transition-all" />
              <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyan-500/20 transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                <BarChart3 className="text-white" size={32} />
              </div>
              <p className="text-xl font-black text-white mb-2">Analytics</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">View Statistics</p>
            </div>

            {/* Team Status - Purple Theme */}
            <div
              onClick={() => navigate('/team-status')}
              className="group relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-[32px] p-8 text-center hover:bg-purple-500/10 hover:border-purple-500/30 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-purple-500/10 blur-[40px] rounded-full group-hover:bg-purple-500/20 transition-all" />
              <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/20 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <Users className="text-white" size={32} />
              </div>
              <p className="text-xl font-black text-white mb-2">Traffic Staff</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Monitor Team</p>
            </div>

            {/* Control Room - Emerald Theme */}
            <div
              onClick={() => navigate('/management-dashboard')}
              className="group relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-[32px] p-8 text-center hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/10 blur-[40px] rounded-full group-hover:bg-emerald-500/20 transition-all" />
              <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20 transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                <LayoutDashboard className="text-white" size={32} />
              </div>
              <p className="text-xl font-black text-white mb-2">Control Room</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Live Monitor</p>
            </div>
          </div>

          {/* Stats Cards Redesign */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Active Incidents - Red */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 border-l-4 border-l-red-500 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
              <div className="flex justify-between items-start">
                <div className="bg-red-500/20 rounded-full p-2">
                  <AlertTriangle className="text-red-400 w-6 h-6" />
                </div>
                <span className="text-green-400 text-sm">↑</span>
              </div>
              <p className="text-red-400 text-4xl font-black mt-2">{dashboardData?.incidents?.inProgress || 12}</p>
              <p className="text-white font-bold">Active Incidents</p>
              <p className="text-white/50 text-xs">3 require immediate attention</p>
            </div>

            {/* Avg Response Time - Green */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 border-l-4 border-l-green-500 shadow-[0_0_20px_rgba(34,197,94,0.15)]">
              <div className="flex justify-between items-start">
                <div className="bg-green-500/20 rounded-full p-2">
                  <Clock className="text-green-400 w-6 h-6" />
                </div>
                <span className="text-green-400 text-sm">↑</span>
              </div>
              <p className="text-green-400 text-4xl font-black mt-2">{dashboardData?.performance?.averageResponseTime || 8.2}m</p>
              <p className="text-white font-bold">Avg Response Time</p>
              <p className="text-white/50 text-xs">-0.9m from last period</p>
            </div>

            {/* Total Incidents - Blue */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 border-l-4 border-l-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
              <div className="flex justify-between items-start">
                <div className="bg-blue-500/20 rounded-full p-2">
                  <Activity className="text-blue-400 w-6 h-6" />
                </div>
                <span className="text-red-400 text-sm">↓</span>
              </div>
              <p className="text-blue-400 text-4xl font-black mt-2">{dashboardData?.incidents?.total || 127}</p>
              <p className="text-white font-bold">Total Incidents</p>
              <p className="text-white/50 text-xs">-18 from last period</p>
            </div>

            {/* Staff Utilization - Yellow */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 border-l-4 border-l-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.15)]">
              <div className="flex justify-between items-start">
                <div className="bg-yellow-500/20 rounded-full p-2">
                  <Users className="text-yellow-400 w-6 h-6" />
                </div>
                <span className="text-green-400 text-sm">↑</span>
              </div>
              <p className="text-yellow-400 text-4xl font-black mt-2">{dashboardData?.performance?.efficiencyRating || 94}%</p>
              <p className="text-white font-bold">Staff Utilization</p>
              <p className="text-white/50 text-xs">+3% from last period</p>
            </div>
          </div>

          {/* Recent Incidents Section */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Recent Incidents</h3>
            <div className="space-y-3">
              {filteredIncidents.map((incident) => (
                <div key={incident.id} className="backdrop-blur-md bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${incident.severity === 'high' ? 'bg-red-500' :
                        incident.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                      <div>
                        <div className="text-white font-medium">{incident.location}</div>
                        <div className="text-white/50 text-sm">{incident.type} • {incident.status}</div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleIncidentAction('view', incident.id)}
                        className="text-cyan-400 hover:text-cyan-300 text-sm"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleIncidentAction('assign', incident.id)}
                        className="text-green-400 hover:text-green-300 text-sm"
                      >
                        Assign
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lanes Detail Section */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Car className="w-5 h-5 mr-2 text-blue-400" />
              Lanes Detail & Management
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {lanes.map((lane) => (
                <div key={lane.id} className={`backdrop-blur-md rounded-xl p-5 border transition-all duration-300 ${lane.status === 'blocked'
                  ? 'bg-red-500/10 border-red-500/30'
                  : 'bg-white/5 border-white/10 hover:border-green-500/30'
                  }`}>
                  {/* Lane Header */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-white font-bold text-sm">{lane.name}</p>
                      <p className="text-white/50 text-xs">{lane.road}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-bold ${lane.status === 'blocked'
                      ? 'bg-red-500/30 text-red-300'
                      : 'bg-green-500/30 text-green-300'
                      }`}>
                      {lane.status === 'blocked' ? '🔴 Blocked' : '🟢 Open'}
                    </div>
                  </div>

                  {/* Lane Traffic Info */}
                  <div className="bg-white/5 rounded-lg p-3 mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70 text-xs">Traffic Level</span>
                      <span className={`text-xs font-bold ${lane.trafficLevel === 'high' ? 'text-red-400' :
                        lane.trafficLevel === 'medium' ? 'text-yellow-400' :
                          lane.trafficLevel === 'closed' ? 'text-gray-400' :
                            'text-green-400'
                        }`}>
                        {lane.trafficLevel === 'closed' ? 'Closed' : lane.trafficLevel.toUpperCase()}
                      </span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                      <div
                        className={`h-2 rounded-full ${lane.trafficLevel === 'high' ? 'bg-red-500' :
                          lane.trafficLevel === 'medium' ? 'bg-yellow-500' :
                            lane.trafficLevel === 'closed' ? 'bg-gray-500' :
                              'bg-green-500'
                          }`}
                        style={{
                          width: lane.trafficLevel === 'high' ? '100%' :
                            lane.trafficLevel === 'medium' ? '60%' :
                              lane.trafficLevel === 'closed' ? '0%' :
                                '30%'
                        }}
                      ></div>
                    </div>
                    <p className="text-white/50 text-xs">{lane.vehicles} vehicles</p>
                  </div>

                  {/* Action/Notes Display */}
                  {(lane.action || lane.notes) && (
                    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-2 mb-3">
                      {lane.action && <p className="text-yellow-300 text-xs font-bold mb-1">{lane.action}</p>}
                      {lane.notes && <p className="text-yellow-200 text-xs">{lane.notes}</p>}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleLaneAction(lane.id, 'block')}
                      disabled={lane.status === 'blocked'}
                      className={`flex-1 text-xs font-bold py-2 rounded-lg transition-all ${lane.status === 'blocked'
                        ? 'bg-red-500/30 text-red-300 cursor-not-allowed'
                        : 'bg-red-500/20 text-red-400 hover:bg-red-500/40 cursor-pointer'
                        }`}
                    >
                      Block
                    </button>
                    <button
                      onClick={() => handleLaneAction(lane.id, 'release')}
                      disabled={lane.status === 'open'}
                      className={`flex-1 text-xs font-bold py-2 rounded-lg transition-all ${lane.status === 'open'
                        ? 'bg-green-500/30 text-green-300 cursor-not-allowed'
                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/40 cursor-pointer'
                        }`}
                    >
                      Release
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ManagementHome;
