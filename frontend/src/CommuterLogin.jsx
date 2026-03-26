import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Car, Building, Mail, Lock, Eye, EyeOff, AlertCircle, Users, Shield, Phone } from 'lucide-react';

function CommuterLogin({ onLogin, onRegisterClick }) {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('commuter');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      let response;

      if (userType === 'commuter') {
        // Commuter login
        response = await axios.post(`${API_BASE}/api/auth/login`, {
          loginIdentifier: email,
          password: password
        }, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        if (response.status === 200 && response.data) {
          const { token, user, message } = response.data;

          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));

          setSuccess('✅ Login successful! Redirecting...');

          const userData = {
            identifier: email,
            name: email.split('@')[0],
            type: 'commuter',
            token: token,
            user: user
          };

          setTimeout(() => {
            onLogin(userData);
            navigate('/dashboard');
          }, 1000);
        } else {
          throw new Error('Login failed');
        }
      } else {
        // Management login
        console.log('🔑 Attempting management login...');
        console.log('📧 Email:', email);
        console.log('🌐 API URL:', `${API_BASE}/api/management-system/login`);

        response = await axios.post(`${API_BASE}/api/management-system/login`, {
          email: email,
          password: password
        }, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        console.log('📥 Management login response:', response.status);
        console.log('📦 Response data:', response.data);

        if (response.status === 200 && response.data) {
          const { token, management, message } = response.data;

          localStorage.setItem('managementToken', token);
          localStorage.setItem('managementData', JSON.stringify(management));

          setSuccess('✅ Management login successful! Redirecting...');

          // Redirect to management home
          setTimeout(() => {
            window.location.href = '/management-home';
          }, 1000);
        } else {
          throw new Error('Management login failed');
        }
      }
    } catch (error) {
      console.error('❌ Login error details:');
      console.error('   Error message:', error.message);
      console.error('   Error code:', error.code);
      console.error('   Error response:', error.response);
      console.error('   Error status:', error.response?.status);
      console.error('   Error data:', error.response?.data);

      const errorMessage = error.response?.data?.error || error.message;
      setError(`❌ ${userType === 'commuter' ? 'Commuter' : 'Management'} login failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleUserType = (type) => {
    setUserType(type);
    setError('');
    setSuccess('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md border border-white/20 p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`w-20 h-20 bg-gradient-to-r ${userType === 'commuter' ? 'from-blue-500 to-blue-600' : 'from-purple-500 to-purple-600'} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
            {userType === 'commuter' ? (
              <Car className="w-10 h-10 text-white" />
            ) : (
              <Building className="w-10 h-10 text-white" />
            )}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Smart Traffic</h1>
          <p className="text-blue-100">
            {userType === 'commuter' ? 'Commuter Portal' : 'Management System'}
          </p>
        </div>

        {/* User Type Toggle */}
        <div className="flex bg-white/10 backdrop-blur rounded-lg p-1 mb-6">
          <button
            onClick={() => toggleUserType('commuter')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md transition-all duration-200 ${userType === 'commuter'
              ? 'bg-white/20 text-white shadow-sm'
              : 'text-blue-100 hover:text-white'
              }`}
          >
            <Users size={18} className="mr-2" />
            Commuter
          </button>
          <button
            onClick={() => toggleUserType('management')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md transition-all duration-200 ${userType === 'management'
              ? 'bg-white/20 text-white shadow-sm'
              : 'text-blue-100 hover:text-white'
              }`}
          >
            <Shield size={18} className="mr-2" />
            Management
          </button>
        </div>

        {/* Messages */}
        {success && (
          <div className="bg-green-500/20 backdrop-blur border border-green-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-green-300" />
              <p className="text-green-200 text-sm">{success}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 backdrop-blur border border-red-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-300" />
              <p className="text-red-200 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-300"
                placeholder="Enter your email address"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-300"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-300"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full ${userType === 'commuter' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'} text-white py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span className="ml-2">Signing in...</span>
              </div>
            ) : (
              `Sign In as ${userType === 'commuter' ? 'Commuter' : 'Management'}`
            )}
          </button>
        </form>

        {/* Register Link - Only for Commuter */}
        {userType === 'commuter' && (
          <div className="mt-6 text-center">
            <p className="text-gray-200 text-sm">
              New commuter?{' '}
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="text-blue-300 hover:text-blue-200 font-medium transition-colors"
              >
                Register Here
              </button>
            </p>
          </div>
        )}

        {/* Management Register Link - Only for Management */}
        {userType === 'management' && (
          <div className="mt-6 text-center">
            <p className="text-gray-200 text-sm">
              New management staff?{' '}
              <button
                type="button"
                onClick={() => navigate('/management-register')}
                className="text-purple-300 hover:text-purple-200 font-medium transition-colors"
              >
                Register Here
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CommuterLogin;