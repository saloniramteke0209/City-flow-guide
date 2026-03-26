import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from './services/api'

function Register({ onRegistered }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('test123')
  const [phone, setPhone] = useState('1234567890')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      if (!email || !password || !phone) {
        setError('Please fill all fields')
        setIsLoading(false)
        return
      }

      const response = await authAPI.register({
        email,
        password,
        phone
      })

      setSuccess('✅ Registration successful! You can now login.')
      setEmail('')
      setPassword('')
      setPhone('')

      setTimeout(() => {
        onBackToLogin()
      }, 2000)
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message
      setError(`❌ Registration failed: ${errorMessage}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Register Card */}
      <div className="relative z-10">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl w-full max-w-md border border-white/20 overflow-hidden">
          {/* Header */}
          <div className="relative p-8 border-b border-white/20">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
              <p className="text-blue-100 text-sm">Join Smart Traffic Management</p>
            </div>
          </div>

          {/* Registration Form */}
          <div className="p-8">

            {success && (
              <div className="bg-green-500/20 backdrop-blur border border-green-500/30 rounded-2xl p-4 mb-6">
                <p className="text-green-200 text-sm">{success}</p>
              </div>
            )}

            {error && (
              <div className="bg-red-500/20 backdrop-blur border border-red-500/30 rounded-2xl p-4 mb-6">
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500/50 text-white placeholder-white/50"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500/50 text-white placeholder-white/50"
                  placeholder="1234567890"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500/50 text-white placeholder-white/50"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Registering...' : 'Register'}
              </button>

              <button
                type="button"
                onClick={() => {
                  console.log('🔙 Navigating back to login...');
                  navigate('/login');
                }}
                className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-all border border-white/20"
              >
                Back to Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
