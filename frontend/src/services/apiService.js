import axios from 'axios';

// Base API configuration
const API_BASE_URL = 'http://localhost:3000';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('managementToken');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common error scenarios
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('managementToken');
      localStorage.removeItem('managementData');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

// API service functions
export const apiService = {
  // Auth endpoints
  auth: {
    loginCommuter: (credentials) => 
      api.post('/api/auth/login', credentials),
    
    loginManagement: (credentials) => 
      api.post('/api/management-system/login', credentials),
    
    registerCommuter: (userData) => 
      api.post('/api/auth/register', userData),
    
    registerManagement: (userData) => 
      api.post('/api/management-system/register', userData)
  },

  // Dashboard endpoints
  dashboard: {
    getCommuterData: () => 
      api.get('/api/dashboard'),
    
    getManagementData: () => 
      api.get('/api/management-system/dashboard'),
    
    getProfile: () => 
      api.get('/api/profile'),
    
    updateProfile: (data) => 
      api.put('/api/profile', data)
  },

  // Traffic endpoints
  traffic: {
    getIncidents: (params = {}) => 
      api.get('/api/incidents', { params }),
    
    createIncident: (incident) => 
      api.post('/api/incidents', incident),
    
    updateIncident: (id, data) => 
      api.put(`/api/incidents/${id}`, data),
    
    deleteIncident: (id) => 
      api.delete(`/api/incidents/${id}`),
    
    getRoutes: () => 
      api.get('/api/routes'),
    
    getTrafficData: (city) => 
      api.get(`/api/traffic/${city}`)
  },

  // Management endpoints
  management: {
    getStaff: () => 
      api.get('/api/management-system/staff'),
    
    createStaff: (staffData) => 
      api.post('/api/management-system/staff', staffData),
    
    updateStaff: (id, data) => 
      api.put(`/api/management-system/staff/${id}`, data),
    
    deleteStaff: (id) => 
      api.delete(`/api/management-system/staff/${id}`),
    
    getAnalytics: (params = {}) => 
      api.get('/api/management-system/analytics', { params }),
    
    updateLocation: (location) => 
      api.post('/api/management-system/location', location),
    
    getActiveUsers: () => 
      api.get('/api/management-system/active-users')
  },

  // Utility endpoints
  utility: {
    getNotifications: () => 
      api.get('/api/notifications'),
    
    markNotificationRead: (id) => 
      api.put(`/api/notifications/${id}/read`),
    
    getSettings: () => 
      api.get('/api/settings'),
    
    updateSettings: (settings) => 
      api.put('/api/settings', settings)
  }
};

// Error handling utility
export const handleApiError = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return data?.error || 'Bad request';
      case 401:
        return data?.error || 'Unauthorized';
      case 403:
        return data?.error || 'Forbidden';
      case 404:
        return data?.error || 'Not found';
      case 500:
        return data?.error || 'Server error';
      default:
        return data?.error || 'An error occurred';
    }
  } else if (error.request) {
    return 'Network error. Please check your connection.';
  } else {
    return 'An unexpected error occurred.';
  }
};

export default api;
