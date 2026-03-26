import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Bell, AlertTriangle, BarChart3, Map } from 'lucide-react';
import HomeNav from './components/navbars/HomeNav';

function HomePage({ user, onLogout }) {
  const navigate = useNavigate()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [weather, setWeather] = useState({
    temperature: '28°C',
    condition: 'Partly Cloudy',
    humidity: '65%'
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const getTrafficStatus = () => {
    const hour = currentTime.getHours()
    if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 19)) {
      return { status: 'Heavy', color: 'text-red-400' }
    }
    return { status: 'Moderate', color: 'text-yellow-400' }
  }

  const getPeakHourWarning = () => {
    const hour = currentTime.getHours()
    if (hour >= 7 && hour <= 9) {
      return 'Peak hour in 30 mins - leave now to save 15 mins'
    } else if (hour >= 16 && hour <= 18) {
      return 'Peak hour active - expect heavy traffic'
    }
    return 'Off-peak hours - good time to travel'
  }

  const traffic = getTrafficStatus()
  const bottomNav = [
    { icon: Home, label: 'Home', path: '/home', active: true },
    { icon: Map, label: 'Route', path: '/routes', active: false },
    { icon: BarChart3, label: 'Dashboard', path: '/dashboard', active: false },
    { icon: Bell, label: 'Notifications', path: '/notifications', active: false },
    { icon: AlertTriangle, label: 'Emergency', path: '/issues', active: false }
  ]

  return (
    <div className="min-h-screen relative">
      {/* Full-screen background image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1511792442476-0e5f76f5c6b?auto=format&fit=crop&w=2000&q=80)' }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>

      {/* Top Bar */}
      <header className="relative z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">🚦</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">RoadMate</h1>
                <p className="text-xs text-cyan-200">Smart Traffic System</p>
              </div>
            </div>
            
            {/* Live Clock + Weather */}
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-lg font-medium text-white">{formatTime(currentTime)}</div>
                <div className="text-xs text-gray-300">{currentTime.toLocaleDateString()}</div>
              </div>
              <div className="px-3 py-1 bg-cyan-500/20 backdrop-blur-sm rounded-full border border-cyan-400/30">
                <div className="flex items-center space-x-2">
                  <span className="text-cyan-300">🌤️</span>
                  <span className="text-xs text-cyan-200">{weather.temperature}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4">
        {/* Hero Section */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your Smart Commute<br />Starts Here
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12">
            Smarter Commutes. Safer Roads.
          </p>
          
          {/* Big CTA Button */}
          <button
            onClick={() => navigate('/routes')}
            className="group relative inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-lg font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            <span>Start Commuting</span>
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </main>

      {/* Bottom Info Strip */}
      <div className="fixed bottom-20 left-0 right-0 z-40 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Traffic Staff */}
              <div className="flex items-center space-x-3">
                <Car className={`w-6 h-6 ${traffic.color}`} />
                <div>
                  <p className="text-sm text-white/60">Traffic Staff</p>
                  <p className={`font-semibold text-white ${traffic.color}`}>{traffic.status}</p>
                </div>
              </div>

              {/* Current Location */}
              <div className="flex items-center space-x-3">
                <MapPin className="w-6 h-6 text-cyan-400" />
                <div>
                  <p className="text-sm text-white/60">Current Location</p>
                  <p className="font-semibold text-white">Pune, Maharashtra</p>
                </div>
              </div>

              {/* Peak Hour Warning */}
              <div className="flex items-center space-x-3">
                <Clock className="w-6 h-6 text-yellow-400" />
                <div>
                  <p className="text-sm text-white/60">Peak Hour Warning</p>
                  <p className="font-semibold text-white">{getPeakHourWarning()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Home Navigation */}
      <HomeNav />
    </div>
  )
}

export default HomePage
