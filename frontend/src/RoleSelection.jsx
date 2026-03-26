import React from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Users, 
  Stethoscope, 
  UserCheck, 
  Shield, 
  Building,
  Car,
  Activity,
  FileText,
  Settings
} from 'lucide-react'

function RoleSelection({ user, onLogout }) {
  const navigate = useNavigate()

  const roles = [
    {
      id: 'admin',
      title: 'Admin',
      description: 'System administration and user management',
      icon: <Shield className="w-8 h-8" />,
      color: 'from-purple-600 to-purple-800',
      hoverColor: 'hover:from-purple-700 hover:to-purple-900',
      route: '/admin-dashboard'
    },
    {
      id: 'doctor',
      title: 'Doctor',
      description: 'Medical staff and healthcare services',
      icon: <Stethoscope className="w-8 h-8" />,
      color: 'from-red-600 to-red-800',
      hoverColor: 'hover:from-red-700 hover:to-red-900',
      route: '/doctor-dashboard'
    },
    {
      id: 'patient',
      title: 'Patient',
      description: 'Patient portal and medical records',
      icon: <UserCheck className="w-8 h-8" />,
      color: 'from-blue-600 to-blue-800',
      hoverColor: 'hover:from-blue-700 hover:to-blue-900',
      route: '/patient-dashboard'
    },
    {
      id: 'management',
      title: 'Traffic Management',
      description: 'Traffic control and monitoring',
      icon: <Car className="w-8 h-8" />,
      color: 'from-green-600 to-green-800',
      hoverColor: 'hover:from-green-700 hover:to-green-900',
      route: '/management-home'
    },
    {
      id: 'commuter',
      title: 'Commuter',
      description: 'Daily commute and route planning',
      icon: <Users className="w-8 h-8" />,
      color: 'from-indigo-600 to-indigo-800',
      hoverColor: 'hover:from-indigo-700 hover:to-indigo-900',
      route: '/home'
    }
  ]

  const quickActions = [
    {
      title: 'View Routes',
      icon: <Activity className="w-5 h-5" />,
      route: '/routes'
    },
    {
      title: 'Report Issue',
      icon: <FileText className="w-5 h-5" />,
      route: '/issues'
    },
    {
      title: 'Notifications',
      icon: <Settings className="w-5 h-5" />,
      route: '/notifications'
    }
  ]

  return (
    <div className="min-h-screen relative">
      {/* Full-screen background image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{ backgroundImage: 'url(https://plus.unsplash.com/premium_photo-1661875371684-2e579931d559?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)' }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Building className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-white">Smart Traffic Management</h1>
                <p className="text-xs text-gray-200">Select Your Role</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-medium text-white">Welcome, {user?.name || 'User'}!</div>
                <div className="text-xs text-gray-200">Choose your dashboard</div>
              </div>
              <button 
                onClick={onLogout}
                className="px-4 py-2 bg-red-600/20 text-red-300 rounded-lg hover:bg-red-600/30 transition-colors border border-red-500/30"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Choose Your Role
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Select your role to access the appropriate dashboard and features tailored to your needs.
          </p>
        </section>

        {/* Role Cards */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => navigate(role.route)}
                className={`group relative bg-gradient-to-br ${role.color} ${role.hoverColor} p-8 rounded-2xl shadow-xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-left`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    {role.icon}
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl">→</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">{role.title}</h3>
                <p className="text-gray-200 text-sm leading-relaxed">{role.description}</p>
                
                <div className="mt-6 pt-6 border-t border-white/20">
                  <span className="text-white/80 text-sm font-medium">Click to enter →</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Quick Actions</h3>
          <div className="flex justify-center">
            <div className="inline-flex bg-white/10 backdrop-blur-md rounded-xl p-2 border border-white/20">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => navigate(action.route)}
                  className="flex items-center space-x-2 px-6 py-3 text-white hover:bg-white/20 rounded-lg transition-colors"
                >
                  {action.icon}
                  <span>{action.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Help Section */}
        <section className="text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4">Need Help?</h3>
            <p className="text-gray-200 mb-6">
              If you're unsure which role to select, or need assistance with your account, 
              please contact your system administrator.
            </p>
            <div className="flex justify-center space-x-4">
              <button 
                onClick={() => navigate('/help')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Help Center
              </button>
              <button 
                onClick={() => navigate('/support')}
                className="px-6 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors border border-white/30"
              >
                Contact Support
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/10 backdrop-blur-md border-t border-white/20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-200">
            <p>© 2024 Smart Traffic Management System</p>
            <p className="mt-1">Secure Role-Based Access Control</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default RoleSelection
