import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  AlertTriangle, 
  Info, 
  Clock, 
  MapPin, 
  Phone, 
  HelpCircle, 
  User, 
  Menu,
  X,
  TrendingUp,
  Shield,
  Navigation,
  Bell,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  XCircle
} from 'lucide-react';
import DashboardHeader from './components/DashboardHeader';

function CommuterDashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data
  const trafficStats = {
    overall: 'moderate',
    activeAlerts: 3,
    roadsAffected: 2,
    lastUpdated: '2 mins ago'
  };

  const currentAlerts = [
    {
      id: 1,
      type: 'accident',
      severity: 'high',
      time: '10 mins ago',
      description: 'Minor accident on Highway 101 - Lane blocked, expect 15 min delays',
      location: 'Highway 101, Exit 23'
    },
    {
      id: 2,
      type: 'construction',
      severity: 'medium',
      time: '1 hour ago',
      description: 'Road work on Main Street - Single lane traffic',
      location: 'Main St, Downtown'
    },
    {
      id: 3,
      type: 'event',
      severity: 'low',
      time: '2 hours ago',
      description: 'City marathon this weekend - Plan alternate routes',
      location: 'City Center Area'
    }
  ];

  const roadConditions = [
    { name: 'Highway 101', status: 'moderate', icon: '🛣️' },
    { name: 'Main Street', status: 'slow', icon: '🏙️' },
    { name: 'Airport Road', status: 'smooth', icon: '✈️' },
    { name: 'Bridge Avenue', status: 'blocked', icon: '🌉' }
  ];

  const recommendations = [
    {
      title: 'Best Time to Travel',
      description: 'Leave after 9:30 AM for smooth traffic',
      icon: Clock,
      color: 'blue'
    },
    {
      title: 'Areas to Avoid',
      description: 'Downtown area due to construction',
      icon: AlertTriangle,
      color: 'yellow'
    },
    {
      title: 'Safety Tip',
      description: 'Keep extra fuel during peak hours',
      icon: Shield,
      color: 'green'
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'smooth': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'slow': return 'bg-orange-100 text-orange-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOverallColor = (status) => {
    switch (status) {
      case 'smooth': return 'bg-green-50 border-green-200 text-green-800';
      case 'moderate': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'heavy': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Beautiful Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6b7fa?ixlib=rb-4.1.0&auto=format&fit=crop&w=2070&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Soft gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-emerald-600/20"></div>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Dashboard Header */}
        <DashboardHeader role="commuter" title="TrafficFlow Commuter" />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 mb-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">Good Morning, Plan Your Journey</h1>
                <p className="text-white/80 text-lg">Here's the latest traffic update in your area</p>
                <div className="flex items-center mt-4 space-x-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-white/70" />
                    <span className="text-sm text-white/90">San Francisco Bay Area</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-white/70" />
                    <span className="text-sm text-white/90">{currentTime.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                  <Navigation className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Traffic Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/15 transition-all duration-300 ${trafficStats.overall === 'moderate' ? 'border-yellow-400/50' : ''}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/80">Overall Traffic</p>
                  <p className="text-2xl font-bold capitalize text-white mt-1">{trafficStats.overall}</p>
                </div>
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                  {trafficStats.overall === 'smooth' && <CheckCircle className="w-6 h-6 text-green-400" />}
                  {trafficStats.overall === 'moderate' && <AlertCircle className="w-6 h-6 text-yellow-400" />}
                  {trafficStats.overall === 'heavy' && <XCircle className="w-6 h-6 text-red-400" />}
                </div>
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/80">Active Alerts</p>
                  <p className="text-2xl font-bold text-white mt-1">{trafficStats.activeAlerts}</p>
                </div>
                <div className="w-12 h-12 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-red-400/30">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/80">Roads Affected</p>
                  <p className="text-2xl font-bold text-white mt-1">{trafficStats.roadsAffected}</p>
                </div>
                <div className="w-12 h-12 bg-orange-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-orange-400/30">
                  <Navigation className="w-6 h-6 text-orange-400" />
                </div>
              </div>
            </div>

            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white/80">Last Updated</p>
                  <p className="text-lg font-bold text-white mt-1">{trafficStats.lastUpdated}</p>
                </div>
                <div className="w-12 h-12 bg-green-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-green-400/30">
                  <Clock className="w-6 h-6 text-green-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Current Alerts Section */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 mb-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Current Alerts</h2>
              <button className="text-cyan-400 hover:text-cyan-300 font-medium text-sm flex items-center transition-colors">
                View All Alerts
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            <div className="space-y-4">
              {currentAlerts.map((alert) => (
                <div key={alert.id} className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm border ${
                        alert.type === 'accident' ? 'bg-red-500/20 border-red-400/30' : 
                        alert.type === 'construction' ? 'bg-yellow-500/20 border-yellow-400/30' : 'bg-blue-500/20 border-blue-400/30'
                      }`}>
                        {alert.type === 'accident' && <AlertTriangle className="w-5 h-5 text-red-400" />}
                        {alert.type === 'construction' && <Info className="w-5 h-5 text-yellow-400" />}
                        {alert.type === 'event' && <Bell className="w-5 h-5 text-blue-400" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${
                            alert.severity === 'high' ? 'bg-red-500/20 text-red-300 border-red-400/30' :
                            alert.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30' :
                            'bg-green-500/20 text-green-300 border-green-400/30'
                          }`}>
                            {alert.severity}
                          </span>
                          <span className="text-sm text-white/60">{alert.time}</span>
                        </div>
                        <p className="font-medium text-white">{alert.description}</p>
                        <p className="text-sm text-white/60 mt-1">{alert.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Road Conditions Section */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 mb-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Road Conditions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {roadConditions.map((road, index) => (
                <div key={index} className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{road.icon}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${
                      road.status === 'smooth' ? 'bg-green-500/20 text-green-300 border-green-400/30' :
                      road.status === 'moderate' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30' :
                      road.status === 'slow' ? 'bg-orange-500/20 text-orange-300 border-orange-400/30' :
                      'bg-red-500/20 text-red-300 border-red-400/30'
                    }`}>
                      {road.status}
                    </span>
                  </div>
                  <p className="font-medium text-white">{road.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {recommendations.map((rec, index) => {
              const Icon = rec.icon;
              return (
                <div key={index} className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/15 transition-all duration-300">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm border ${
                    rec.color === 'blue' ? 'bg-blue-500/20 border-blue-400/30' :
                    rec.color === 'yellow' ? 'bg-yellow-500/20 border-yellow-400/30' : 'bg-green-500/20 border-green-400/30'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      rec.color === 'blue' ? 'text-blue-400' :
                      rec.color === 'yellow' ? 'text-yellow-400' : 'text-green-400'
                    }`} />
                  </div>
                  <h3 className="font-bold text-white mb-2">{rec.title}</h3>
                  <p className="text-white/80">{rec.description}</p>
                </div>
              );
            })}
          </div>

          {/* Quick Actions Panel */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 mb-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/30 backdrop-blur-sm">
                <AlertTriangle className="w-5 h-5" />
                <span>Report an Issue</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-6 py-3 backdrop-blur-md bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all duration-300">
                <Bell className="w-5 h-5" />
                <span>Check Alerts</span>
              </button>
              <button className="flex items-center justify-center space-x-2 px-6 py-3 backdrop-blur-md bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-all duration-300">
                <Phone className="w-5 h-5" />
                <span>Contact Support</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="backdrop-blur-xl bg-white/10 border-t border-white/20 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded flex items-center justify-center">
                  <Navigation className="w-4 h-4 text-white" />
                </div>
                <span className="text-white/80">© 2024 TrafficFlow. All rights reserved.</span>
              </div>
              <div className="flex space-x-6">
                <button className="text-white/80 hover:text-white text-sm transition-colors">Help</button>
                <button className="text-white/80 hover:text-white text-sm transition-colors">About</button>
                <button className="text-white/80 hover:text-white text-sm transition-colors">Contact</button>
                <button className="text-white/80 hover:text-white text-sm transition-colors">Terms</button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default CommuterDashboard;