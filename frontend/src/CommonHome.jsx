import React from 'react'
import { useNavigate } from 'react-router-dom'

function CommonHome({ user, onLogout }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen relative">
      {/* Full-screen background image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1661875371684-2e579931d559?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70"></div>
      </div>

      {/* Navigation Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="icon-dashboard text-white text-xl"></span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Smart Traffic Management</h1>
                <p className="text-sm text-gray-200">Welcome, {user?.name || 'Guest'}!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <span className="icon-dashboard"></span>
                <span>Dashboard</span>
              </button>
              <button 
                onClick={onLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
              >
                <span className="icon-logout"></span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-white mb-4">
                Welcome to Smart Traffic Management System
              </h2>
              <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                Your comprehensive solution for real-time traffic monitoring, route optimization, and urban mobility management.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-blue-500/20 backdrop-blur border border-blue-400/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="icon-routes text-blue-300 text-2xl"></span>
                  <span className="text-2xl font-bold text-blue-300">24</span>
                </div>
                <p className="text-sm text-blue-100">Active Routes</p>
              </div>
              <div className="bg-green-500/20 backdrop-blur border border-green-400/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="icon-alerts text-green-300 text-2xl"></span>
                  <span className="text-2xl font-bold text-green-300">8</span>
                </div>
                <p className="text-sm text-green-100">Traffic Alerts</p>
              </div>
              <div className="bg-purple-500/20 backdrop-blur border border-purple-400/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="icon-time text-purple-300 text-2xl"></span>
                  <span className="text-2xl font-bold text-purple-300">15</span>
                </div>
                <p className="text-sm text-purple-100">Min Avg Time</p>
              </div>
              <div className="bg-orange-500/20 backdrop-blur border border-orange-400/30 rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="icon-safety text-orange-300 text-2xl"></span>
                  <span className="text-2xl font-bold text-orange-300">98%</span>
                </div>
                <p className="text-sm text-orange-100">Safety Score</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <button onClick={() => navigate('/routes')} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg">
                  <span className="icon-routes text-xl mb-1"></span>
                  <p className="font-semibold text-sm">View Routes</p>
                </button>

                <button onClick={() => navigate('/notifications')} className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-3 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg">
                  <span className="icon-alerts text-xl mb-1"></span>
                  <p className="font-semibold text-sm">Notifications</p>
                </button>

                <button onClick={() => navigate('/issues')} className="bg-gradient-to-r from-red-600 to-rose-600 text-white p-3 rounded-lg hover:from-red-700 hover:to-rose-700 transition-all shadow-lg">
                  <span className="text-xl mb-1">🚨</span>
                  <p className="font-semibold text-sm">Report Issue</p>
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-8">Platform Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="icon-routes text-blue-600 text-xl"></span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Real-Time Routes</h4>
              <p className="text-slate-600">Get live traffic updates and optimal route suggestions for your daily commute.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="icon-alerts text-green-600 text-xl"></span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Traffic Alerts</h4>
              <p className="text-slate-600">Receive instant notifications about traffic incidents, road closures, and delays.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="icon-time text-purple-600 text-xl"></span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Time Optimization</h4>
              <p className="text-slate-600">Save time with intelligent route planning and traffic prediction algorithms.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <span className="icon-safety text-orange-600 text-xl"></span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Safety Monitoring</h4>
              <p className="text-slate-600">Stay safe with real-time safety alerts and emergency response coordination.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="icon-shield text-red-600 text-xl"></span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Secure Access</h4>
              <p className="text-slate-600">Enterprise-grade security with role-based access control and data encryption.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <span className="icon-dashboard text-indigo-600 text-xl"></span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">Analytics Dashboard</h4>
              <p className="text-slate-600">Comprehensive analytics and reporting for traffic management and optimization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="icon-dashboard text-2xl"></span>
            <span className="text-xl font-bold">Smart Traffic Management System</span>
          </div>
          <p className="text-slate-400">© 2024 Smart Traffic Management. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default CommonHome
