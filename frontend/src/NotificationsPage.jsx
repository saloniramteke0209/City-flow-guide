import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, AlertTriangle, CheckCircle, Clock, MapPin, TrendingUp, X } from 'lucide-react';
import NotificationNav from './components/navbars/NotificationNav';

function NotificationsPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentTime, setCurrentTime] = useState(new Date());

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'urgent',
      title: 'Heavy Traffic on NH-48',
      message: 'Expect 30-45 min delays on your usual route',
      time: '2 min ago',
      icon: AlertTriangle,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/30'
    },
    {
      id: 2,
      type: 'pending',
      title: 'Metro Schedule Change',
      message: 'Weekend metro timing adjusted by 15 mins',
      time: '1 hour ago',
      icon: Clock,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500/30'
    },
    {
      id: 3,
      type: 'done',
      title: 'Route Optimized',
      message: 'Your daily commute route has been optimized',
      time: '3 hours ago',
      icon: CheckCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500/30'
    },
    {
      id: 4,
      type: 'urgent',
      title: 'Road Closure Alert',
      message: 'Pune-Mumbai Expressway closed for maintenance',
      time: '5 hours ago',
      icon: AlertTriangle,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500/30'
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeFilter === 'urgent') return notification.type === 'urgent';
    if (activeFilter === 'pending') return notification.type === 'pending';
    if (activeFilter === 'done') return notification.type === 'done';
    return true;
  });

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80)' }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="backdrop-blur-md bg-black/30 border-b border-white/20 p-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Bell className="w-6 h-6 text-white" />
              <h1 className="text-xl font-bold text-white">Notifications</h1>
            </div>
            <div className="text-white/70 text-sm">
              {formatTime(currentTime)}
            </div>
          </div>
        </header>

        {/* Notifications List */}
        <main className="p-4 pb-24">
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`backdrop-blur-md bg-white/10 border ${notification.borderColor} rounded-2xl p-4 transition-all duration-300 hover:bg-white/20`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-xl ${notification.bgColor}`}>
                    <notification.icon className={`w-5 h-5 ${notification.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">{notification.title}</h3>
                    <p className="text-white/70 text-sm">{notification.message}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <MapPin className="w-4 h-4 text-white/50" />
                      <span className="text-white/50 text-xs">{notification.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Notification Navigation */}
        <NotificationNav />
      </div>
    </div>
  );
}

export default NotificationsPage;
