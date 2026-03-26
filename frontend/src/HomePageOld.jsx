import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Notifications from './components/Notifications'

function HomePage({ user, onLogout }) {
  const navigate = useNavigate()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedCity, setSelectedCity] = useState('mumbai')
  const [weather, setWeather] = useState({
    temperature: '28°C',
    condition: 'Partly Cloudy',
    humidity: '65%'
  })

  const indianCities = [
    { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', traffic: 'heavy' },
    { id: 'delhi', name: 'Delhi', state: 'Delhi NCR', traffic: 'severe' },
    { id: 'bangalore', name: 'Bangalore', state: 'Karnataka', traffic: 'moderate' },
    { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', traffic: 'moderate' },
    { id: 'kolkata', name: 'Kolkata', state: 'West Bengal', traffic: 'heavy' },
    { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', traffic: 'moderate' },
    { id: 'pune', name: 'Pune', state: 'Maharashtra', traffic: 'heavy' },
    { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', traffic: 'moderate' }
  ]

  const popularRoutes = [
    {
      id: 1,
      from: 'Bandra West',
      to: 'Andheri East',
      via: 'Western Express Highway',
      distance: '12.5 km',
      time: '35 mins',
      traffic: 'heavy'
    },
    {
      id: 2,
      from: 'Connaught Place',
      to: 'Gurgaon',
      via: 'NH48',
      distance: '28.3 km',
      time: '55 mins',
      traffic: 'severe'
    },
    {
      id: 3,
      from: 'MG Road',
      to: 'Electronic City',
      via: 'Hosur Road',
      distance: '18.7 km',
      time: '42 mins',
      traffic: 'moderate'
    },
    {
      id: 4,
      from: 'T. Nagar',
      to: 'OMR',
      via: 'IT Corridor',
      distance: '15.2 km',
      time: '38 mins',
      traffic: 'moderate'
    }
  ]

  const currentAlerts = [
    {
      id: 1,
      type: 'accident',
      title: 'Traffic jam on Bandra-Worli Sea Link',
      location: 'Bandra, Mumbai',
      time: '10 mins ago',
      severity: 'high'
    },
    {
      id: 2,
      type: 'construction',
      title: 'Metro construction work in progress',
      location: 'Gurgaon, Delhi NCR',
      time: '25 mins ago',
      severity: 'medium'
    },
    {
      id: 3,
      type: 'weather',
      title: 'Heavy rain expected in evening',
      location: 'Bangalore, Karnataka',
      time: '1 hour ago',
      severity: 'low'
    }
  ]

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

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getTrafficColor = (traffic) => {
    const colors = {
      good: 'bg-green-50 text-green-700 border-green-200',
      moderate: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      heavy: 'bg-orange-50 text-orange-700 border-orange-200',
      severe: 'bg-red-50 text-red-700 border-red-200'
    }
    return colors[traffic] || colors.moderate
  }

  const getAlertColor = (severity) => {
    const colors = {
      high: 'bg-red-50 text-red-700 border-red-200',
      medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
      low: 'bg-blue-50 text-blue-700 border-blue-200'
    }
    return colors[severity] || colors.medium
  }

  return (
    <div className="min-h-screen relative">
      {/* Full-screen background image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1621734387055-bb55d6e4ed11?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)' }}
      >
        {/* Dark overlay for content readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="logo-traffic text-white font-bold text-lg"></span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-white">Smart Traffic</h1>
                <p className="text-xs text-gray-200">India's Traffic Companion</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-medium text-white">{formatTime(currentTime)}</div>
                <div className="text-xs text-gray-200">{formatDate(currentTime)}</div>
              </div>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => navigate('/issues')}
                  className="p-2 text-white hover:text-red-300 transition-colors"
                  title="Report Issue"
                >
                  <span className="icon-report text-xl"></span>
                </button>
                <Notifications />
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold text-sm">{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{user.name}</div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={onLogout}
                        className="text-xs text-gray-200 hover:text-white"
                      >
                        Logout
                      </button>
                      <span className="text-gray-400">|</span>
                      <button 
                        onClick={() => navigate('/issues')}
                        className="text-xs text-red-300 hover:text-red-200"
                      >
                        Report Issue
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-r from-blue-900/60 to-green-900/60">
            {/* Content */}
            <div className="relative z-10 p-8 text-white">
              <h2 className="text-2xl font-bold mb-2">
                Good {currentTime.getHours() < 12 ? 'Morning' : currentTime.getHours() < 18 ? 'Afternoon' : 'Evening'}, {user.name}!
              </h2>
              <p className="text-lg mb-6 text-blue-100">Let's make your Indian commute smoother today</p>
            
              {/* City Selector */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-blue-100 mb-2">Select Your City</label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="px-4 py-2 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/90 backdrop-blur-sm text-gray-900"
                  >
                    {indianCities.map(city => (
                      <option key={city.id} value={city.id}>
                        {city.name}, {city.state}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex items-end space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{weather.temperature}</div>
                    <div className="text-sm text-blue-100">{weather.condition}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-300">{weather.humidity}</div>
                    <div className="text-sm text-blue-100">Humidity</div>
                  </div>
                </div>
              </div>

              {/* Current Traffic Staff */}
              <div className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-sm">
                <span className="icon-condition text-2xl"></span>
                <div>
                  <div className="font-medium text-gray-900">
                    {indianCities.find(c => c.id === selectedCity)?.name} Traffic
                  </div>
                  <div className="text-sm text-gray-600">
                    {indianCities.find(c => c.id === selectedCity)?.traffic.toUpperCase()} conditions expected
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => navigate('/routes')}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-sm hover:bg-white/20 transition-all border border-white/20"
            >
              <div className="icon-routes text-3xl mb-3 text-white"></div>
              <div className="font-medium text-white">Check Routes</div>
              <div className="text-sm text-gray-200 mt-1">View traffic on your route</div>
            </button>
            
            <button 
              onClick={() => navigate('/dashboard')}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-sm hover:bg-white/20 transition-all border border-white/20"
            >
              <div className="icon-time text-3xl mb-3 text-white"></div>
              <div className="font-medium text-white">Travel Time</div>
              <div className="text-sm text-gray-200 mt-1">Get estimated times</div>
            </button>
            
            <button 
              onClick={() => navigate('/notifications')}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-sm hover:bg-white/20 transition-all border border-white/20"
            >
              <div className="icon-alerts text-3xl mb-3 text-white"></div>
              <div className="font-medium text-white">Live Alerts</div>
              <div className="text-sm text-gray-200 mt-1">See current issues</div>
            </button>
          </div>
        </section>

        {/* Popular Routes */}
        <section className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">Popular Routes in {indianCities.find(c => c.id === selectedCity)?.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {popularRoutes.map((route) => (
              <div key={route.id} className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-sm border border-white/20 hover:bg-white/15 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="icon-location text-sm text-white"></span>
                      <h4 className="font-semibold text-white">{route.from} → {route.to}</h4>
                    </div>
                    <p className="text-sm text-gray-200">Via {route.via}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getTrafficColor(route.traffic)}`}>
                    {route.traffic.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-gray-200">
                      <span className="icon-distance"></span>
                      <span>Distance</span>
                    </div>
                    <div className="font-semibold text-white">{route.distance}</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-gray-200">
                      <span className="icon-clock"></span>
                      <span>Time</span>
                    </div>
                    <div className="font-semibold text-white">{route.time}</div>
                  </div>
                  <div className="text-center">
                    <button 
                      onClick={() => navigate('/routes')}
                      className="text-blue-300 hover:text-blue-200 font-medium"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Current Alerts */}
        <section className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Current Traffic Alerts</h3>
            <button 
              onClick={() => navigate('/notifications')}
              className="text-blue-300 hover:text-blue-200 font-medium text-sm"
            >
              View All →
            </button>
          </div>
          
          <div className="space-y-3">
            {currentAlerts.map((alert) => (
              <div key={alert.id} className="bg-white/10 backdrop-blur-md rounded-xl p-4 shadow-sm border border-white/20">
                <div className="flex items-start space-x-3">
                  <span className={`icon-${alert.type} text-2xl mt-0.5 text-white`}></span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-white">{alert.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAlertColor(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-200">
                      <div className="flex items-center space-x-1">
                        <span className="icon-location"></span>
                        <span>{alert.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="icon-clock"></span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-300 hover:text-white">
                    <span className="icon-close"></span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Travel Tips */}
        <section>
          <h3 className="text-lg font-semibold text-white mb-4">Today's Travel Tips</h3>
          <div className="bg-gradient-to-r from-green-900/40 to-blue-900/40 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-start space-x-3">
              <span className="icon-tips text-2xl mt-1 text-white"></span>
              <div>
                <h4 className="font-semibold text-white mb-2">Best Time to Leave</h4>
                <p className="text-gray-200 mb-3">
                  Avoid rush hours in {indianCities.find(c => c.id === selectedCity)?.name}. 
                  Leave 30 minutes early during peak hours to save time.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-100">
                    <span className="icon-heavy mr-1"></span>
                    8:00 AM - 10:00 AM: Heavy
                  </span>
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-100">
                    <span className="icon-heavy mr-1"></span>
                    5:30 PM - 7:30 PM: Heavy
                  </span>
                  <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-gray-100">
                    <span className="icon-light mr-1"></span>
                    11:00 AM - 4:00 PM: Light
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/10 backdrop-blur-md border-t border-white/20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-200">
            <p>Making Indian commutes safer and easier</p>
            <p className="mt-1">© 2024 Smart Traffic Management System</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
