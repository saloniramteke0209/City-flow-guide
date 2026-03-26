import axios from 'axios';

// Enhanced API configuration with better error handling
const API_CONFIG = {
  baseURL: 'http://localhost:3000/api',
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  withCredentials: false // No credentials for now
};

// Create axios instance with enhanced configuration
const apiClient = axios.create(API_CONFIG);

// Enhanced request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Added auth token to request');
    }
    
    // Log request data (without sensitive info)
    if (config.data) {
      const logData = { ...config.data };
      if (logData.password) logData.password = '[HIDDEN]';
      console.log('📤 Request data:', logData);
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Enhanced response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.statusText}`);
    console.log('📥 Response data:', response.data);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error);
    
    // Enhanced error handling
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      console.error(`❌ Server Error ${status}:`, data);
      
      // Handle specific error cases
      switch (status) {
        case 401:
          console.error('🔒 Unauthorized - clearing auth data');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          break;
        case 403:
          console.error('🚫 Forbidden - insufficient permissions');
          break;
        case 404:
          console.error('🔍 Not Found - endpoint does not exist');
          break;
        case 500:
          console.error('💥 Server Error - internal server error');
          break;
      }
      
      error.message = data?.message || `Server error: ${status}`;
    } else if (error.request) {
      // Request was made but no response received
      console.error('📡 Network Error - no response received');
      error.message = 'Network error: Unable to connect to server. Please check if the backend is running.';
    } else {
      // Something else happened
      console.error('💥 Unknown Error:', error.message);
      error.message = `Unknown error: ${error.message}`;
    }
    
    return Promise.reject(error);
  }
);

// Enhanced API service methods
export const apiService = {
  // Health check
  healthCheck: async () => {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  },

  // Authentication methods
  auth: {
    login: async (credentials) => {
      try {
        console.log('🔐 Attempting login...');
        const response = await apiClient.post('/auth/login', credentials);
        return response.data;
      } catch (error) {
        console.error('Login failed:', error);
        throw error;
      }
    },

    register: async (userData) => {
      try {
        console.log('📝 Attempting registration...');
        const response = await apiClient.post('/auth/register', userData);
        return response.data;
      } catch (error) {
        console.error('Registration failed:', error);
        throw error;
      }
    },

    getProfile: async () => {
      try {
        const response = await apiClient.get('/auth/profile');
        return response.data;
      } catch (error) {
        console.error('Get profile failed:', error);
        throw error;
      }
    },

    debugUsers: async () => {
      try {
        const response = await apiClient.get('/auth/debug/users');
        return response.data;
      } catch (error) {
        console.error('Debug users failed:', error);
        throw error;
      }
    }
  },

  // Commuter methods
  commuter: {
    getProfile: async () => {
      try {
        const response = await apiClient.get('/commuter/profile');
        return response.data;
      } catch (error) {
        console.error('Get commuter profile failed:', error);
        throw error;
      }
    },

    updateProfile: async (profileData) => {
      try {
        const response = await apiClient.put('/commuter/profile', profileData);
        return response.data;
      } catch (error) {
        console.error('Update commuter profile failed:', error);
        throw error;
      }
    }
  },

  // Manager methods
  manager: {
    getProfile: async () => {
      try {
        const response = await apiClient.get('/manager/profile');
        return response.data;
      } catch (error) {
        console.error('Get manager profile failed:', error);
        throw error;
      }
    },

    getDashboardStats: async () => {
      try {
        const response = await apiClient.get('/manager/dashboard');
        return response.data;
      } catch (error) {
        console.error('Get dashboard stats failed:', error);
        throw error;
      }
    }
  }
};

// Enhanced token utilities
export const tokenManager = {
  saveAuthData: (token, user) => {
    try {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      console.log('💾 Auth data saved successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to save auth data:', error);
      return false;
    }
  },

  getToken: () => {
    const token = localStorage.getItem('token');
    console.log('🔍 Token retrieved:', token ? 'Exists' : 'None');
    return token;
  },

  getUser: () => {
    try {
      const user = localStorage.getItem('user');
      const userData = user ? JSON.parse(user) : null;
      console.log('👤 User data retrieved:', userData ? 'Exists' : 'None');
      return userData;
    } catch (error) {
      console.error('❌ Failed to parse user data:', error);
      return null;
    }
  },

  clearAuthData: () => {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      console.log('🗑️ Auth data cleared successfully');
      return true;
    } catch (error) {
      console.error('❌ Failed to clear auth data:', error);
      return false;
    }
  },

  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const isAuth = !!token;
    console.log('🔐 Authentication status:', isAuth);
    return isAuth;
  }
};

// Connection test utility
export const connectionTest = {
  testBackend: async () => {
    console.log('🔍 Testing backend connection...');
    try {
      const result = await apiService.healthCheck();
      console.log('✅ Backend connection successful:', result);
      return { success: true, data: result };
    } catch (error) {
      console.error('❌ Backend connection failed:', error);
      return { success: false, error: error.message };
    }
  },

  testFullLogin: async (credentials) => {
    console.log('🔍 Testing full login flow...');
    try {
      // Test backend connection first
      const connectionResult = await connectionTest.testBackend();
      if (!connectionResult.success) {
        return connectionResult;
      }

      // Test login
      const loginResult = await apiService.auth.login(credentials);
      console.log('✅ Full login test successful:', loginResult);
      return { success: true, data: loginResult };
    } catch (error) {
      console.error('❌ Full login test failed:', error);
      return { success: false, error: error.message };
    }
  }
};

export default apiClient;
