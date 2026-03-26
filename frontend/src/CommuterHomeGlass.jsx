import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, MapPin, Navigation, AlertTriangle, Bell, Shield, Zap, LayoutDashboard, Radio, Settings, LogOut, Home, Route, FileText, HelpCircle, Clock, TrendingUp } from 'lucide-react';

const CommuterHomeGlass = ({ user, onLogout }) => {
    const navigate = useNavigate();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [selectedCity, setSelectedCity] = useState('Mumbai');
    const [trafficData, setTrafficData] = useState({
        congestion: 'Moderate',
        incidents: 3,
        avgSpeed: 45,
        routeEfficiency: 78
    });
    const [activeNotifications, setActiveNotifications] = useState(3);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);


    const getTrafficColor = (level) => {
        switch (level) {
            case 'Low': return 'text-green-400';
            case 'Moderate': return 'text-yellow-400';
            case 'High': return 'text-orange-400';
            case 'Severe': return 'text-red-400';
            default: return 'text-gray-400';
        }
    };

    const getStatusColor = (value) => {
        if (value >= 80) return 'text-green-400';
        if (value >= 60) return 'text-yellow-400';
        if (value >= 40) return 'text-orange-400';
        return 'text-red-400';
    };

    const getBatteryColor = (level) => {
        if (level >= 60) return 'text-green-400';
        if (level >= 30) return 'text-yellow-400';
        return 'text-red-400';
    };

    const getSignalBars = () => {
        return Array.from({ length: 5 }, (_, i) => (
            <div
                key={i}
                className={`w-1 bg-current ${i < signalStrength ? 'opacity-100' : 'opacity-30'
                    }`}
                style={{ height: `${(i + 1) * 3}px` }}
            ></div>
        ));
    };

    const handleQuickAction = (action) => {
        console.log(`Quick action: ${action}`);

        // Navigate to appropriate routes based on action
        switch (action) {
            case 'plan-route':
                navigate('/routes');
                break;
            case 'live-traffic':
                navigate('/notifications');
                break;
            case 'dashboard':
                navigate('/dashboard');
                break;
            case 'emergency':
                navigate('/issues');
                break;
            default:
                navigate('/dashboard');
        }
    };

    const handleNotificationClick = () => {
        setActiveNotifications(0);
        navigate('/notifications');
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Full-screen background with image and gradient overlay */}
            <div
                className="fixed inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1661875371684-2e579931d559?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
                }}
            >
                {/* Gradient overlay for glassmorphism effect */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.7), rgba(22, 33, 62, 0.6), rgba(15, 52, 96, 0.5))',
                    }}
                ></div>

                {/* Animated gradient overlay */}
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-pulse"></div>
                </div>

                {/* Floating orbs for visual interest */}
                <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10">
                {/* Glass Header */}
                <header className="backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <Car className="text-white" size={20} />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-white">Smart Traffic</h1>
                                    <p className="text-xs text-gray-300">Intelligent Commuter System</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6">
                                {/* City Selector */}
                                <select
                                    value={selectedCity}
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                    className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                                >
                                    <option value="Mumbai">Mumbai</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Bangalore">Bangalore</option>
                                    <option value="Pune">Pune</option>
                                    <option value="Chennai">Chennai</option>
                                    <option value="Kolkata">Kolkata</option>
                                    <option value="Hyderabad">Hyderabad</option>
                                </select>

                                {/* Time Display */}
                                <div className="text-right">
                                    <div className="text-white text-sm font-medium">
                                        {currentTime.toLocaleTimeString('en-US', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            second: '2-digit'
                                        })}
                                    </div>
                                    <div className="text-gray-300 text-xs">
                                        {currentTime.toLocaleDateString('en-US', {
                                            weekday: 'short',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </div>
                                </div>

                                {/* Notifications */}
                                <button
                                    onClick={handleNotificationClick}
                                    className="relative p-2 text-white/80 hover:text-white transition-colors"
                                >
                                    <Bell size={20} />
                                    {activeNotifications > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium animate-pulse">
                                            {activeNotifications}
                                        </span>
                                    )}
                                </button>

                                {/* User Menu */}
                                <div className="flex items-center space-x-3">
                                    <div className="text-right">
                                        <div className="text-white text-sm font-medium">{user?.name || 'Commuter'}</div>
                                        <div className="text-gray-300 text-xs">Premium Member</div>
                                    </div>
                                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full border-2 border-white/30"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Dashboard */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Glass Welcome Section */}
                    <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 mb-8 border border-white/20 shadow-xl">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-2">
                                    Welcome back, {user?.name || 'Commuter'}! 👋
                                </h2>
                                <p className="text-gray-300 text-lg">
                                    Your daily commute in {selectedCity} is looking good today
                                </p>
                                <div className="flex items-center space-x-4 mt-3">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                                        Optimal Route Available
                                    </span>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                        <Clock className="w-3 h-3 mr-1" />
                                        15 min faster than usual
                                    </span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className={`text-4xl font-bold ${getTrafficColor(trafficData.congestion)}`}>
                                    {trafficData.congestion}
                                </div>
                                <div className="text-gray-300 text-sm">Traffic Level</div>
                                <div className="flex items-center mt-2">
                                    <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                                    <span className="text-green-400 text-xs">-12% from yesterday</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Glass Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all shadow-lg group">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Navigation className="text-blue-400" size={24} />
                                </div>
                                <span className="text-2xl font-bold text-white">{trafficData.avgSpeed}</span>
                            </div>
                            <h3 className="text-white font-medium mb-1">Avg Speed</h3>
                            <p className="text-gray-300 text-sm">km/hour</p>
                            <div className="mt-2 flex items-center text-xs text-green-400">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                +5 km/h from last hour
                            </div>
                        </div>

                        <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all shadow-lg group">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <AlertTriangle className="text-orange-400" size={24} />
                                </div>
                                <span className="text-2xl font-bold text-white">{trafficData.incidents}</span>
                            </div>
                            <h3 className="text-white font-medium mb-1">Active Incidents</h3>
                            <p className="text-gray-300 text-sm">In your area</p>
                            <div className="mt-2 flex items-center text-xs text-yellow-400">
                                <AlertTriangle className="w-3 h-3 mr-1" />
                                1 on your route
                            </div>
                        </div>

                        <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all shadow-lg group">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <TrendingUp className="text-green-400" size={24} />
                                </div>
                                <span className={`text-2xl font-bold ${getStatusColor(trafficData.routeEfficiency)}`}>
                                    {trafficData.routeEfficiency}%
                                </span>
                            </div>
                            <h3 className="text-white font-medium mb-1">Route Efficiency</h3>
                            <p className="text-gray-300 text-sm">Optimal routes</p>
                            <div className="mt-2 flex items-center text-xs text-green-400">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                +3% improvement
                            </div>
                        </div>

                        <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all shadow-lg group">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Clock className="text-purple-400" size={24} />
                                </div>
                                <span className="text-2xl font-bold text-white">24</span>
                            </div>
                            <h3 className="text-white font-medium mb-1">Min Delay</h3>
                            <p className="text-gray-300 text-sm">From normal</p>
                            <div className="mt-2 flex items-center text-xs text-green-400">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                Better than average
                            </div>
                        </div>
                    </div>

                    {/* Glass Quick Actions */}
                    <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 mb-8 border border-white/20 shadow-xl">
                        <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <button
                                onClick={() => handleQuickAction('plan-route')}
                                className="backdrop-blur-md bg-white/10 rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all group"
                            >
                                <Car className="text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
                                <h4 className="text-white font-medium">Plan Route</h4>
                                <p className="text-gray-300 text-sm mt-1">Optimal path</p>
                            </button>

                            <button
                                onClick={() => handleQuickAction('live-traffic')}
                                className="backdrop-blur-md bg-white/10 rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all group"
                            >
                                <Radio className="text-green-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
                                <h4 className="text-white font-medium">Live Traffic</h4>
                                <p className="text-gray-300 text-sm mt-1">Real-time data</p>
                            </button>

                            <button
                                onClick={() => handleQuickAction('dashboard')}
                                className="backdrop-blur-md bg-white/10 rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all group"
                            >
                                <LayoutDashboard className="text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
                                <h4 className="text-white font-medium">Dashboard</h4>
                                <p className="text-gray-300 text-sm mt-1">My commute</p>
                            </button>

                            <button
                                onClick={() => handleQuickAction('emergency')}
                                className="backdrop-blur-md bg-white/10 rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all group"
                            >
                                <Zap className="text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
                                <h4 className="text-white font-medium">Emergency</h4>
                                <p className="text-gray-300 text-sm mt-1">Quick help</p>
                            </button>
                        </div>
                    </div>

                    {/* Glass Recent Activity */}
                    <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 border border-white/20 shadow-xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white">Recent Activity</h3>
                            <button
                                onClick={() => navigate('/notifications')}
                                className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
                            >
                                View All
                            </button>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 backdrop-blur-md bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                        <Route className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Route completed</p>
                                        <p className="text-gray-300 text-sm">Home to Office • 45 min</p>
                                    </div>
                                </div>
                                <span className="text-gray-300 text-sm">2 hours ago</span>
                            </div>

                            <div className="flex items-center justify-between p-3 backdrop-blur-md bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                                        <AlertTriangle className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Traffic alert</p>
                                        <p className="text-gray-300 text-sm">Heavy congestion on Highway 101</p>
                                    </div>
                                </div>
                                <span className="text-gray-300 text-sm">4 hours ago</span>
                            </div>

                            <div className="flex items-center justify-between p-3 backdrop-blur-md bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                                        <LayoutDashboard className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Dashboard updated</p>
                                        <p className="text-gray-300 text-sm">Traffic data refreshed</p>
                                    </div>
                                </div>
                                <span className="text-gray-300 text-sm">6 hours ago</span>
                            </div>
                        </div>
                    </div>

                    {/* Glass Bottom Navigation */}
                    <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-white/10 border-t border-white/20 z-50">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex justify-around items-center h-16">
                                <button
                                    onClick={() => navigate('/home')}
                                    className="flex flex-col items-center justify-center text-white hover:text-blue-400 transition-colors"
                                >
                                    <Home size={20} />
                                    <span className="text-xs mt-1">Home</span>
                                </button>
                                <button
                                    onClick={() => navigate('/routes')}
                                    className="flex flex-col items-center justify-center text-white/80 hover:text-blue-400 transition-colors"
                                >
                                    <Route size={20} />
                                    <span className="text-xs mt-1">Routes</span>
                                </button>
                                <button
                                    onClick={() => navigate('/notifications')}
                                    className="flex flex-col items-center justify-center text-white/80 hover:text-blue-400 transition-colors relative"
                                >
                                    <Bell size={20} />
                                    {activeNotifications > 0 && (
                                        <span className="absolute -top-1 right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                            {activeNotifications}
                                        </span>
                                    )}
                                    <span className="text-xs mt-1">Alerts</span>
                                </button>
                                <button
                                    onClick={() => navigate('/issues')}
                                    className="flex flex-col items-center justify-center text-white/80 hover:text-blue-400 transition-colors"
                                >
                                    <FileText size={20} />
                                    <span className="text-xs mt-1">Issues</span>
                                </button>
                                <button
                                    onClick={() => navigate('/help')}
                                    className="flex flex-col items-center justify-center text-white/80 hover:text-blue-400 transition-colors"
                                >
                                    <HelpCircle size={20} />
                                    <span className="text-xs mt-1">Help</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default CommuterHomeGlass;
