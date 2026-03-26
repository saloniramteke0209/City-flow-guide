import axios from 'axios';

// Create axios instance with base URL from env or fallback to localhost:5000
const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
// Create axios instance with base URL
const API = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await API.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await API.post('/auth/login', credentials);
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await API.get('/auth/profile');
    return response.data;
  },

  // Debug users (for testing)
  debugUsers: async () => {
    const response = await API.get('/auth/debug/users');
    return response.data;
  },
};

// Commuter API functions
export const commuterAPI = {
  // Get commuter profile
  getProfile: async () => {
    const response = await API.get('/commuter/profile');
    return response.data;
  },

  // Update commuter profile
  updateProfile: async (profileData) => {
    const response = await API.put('/commuter/profile', profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await API.put('/commuter/password', passwordData);
    return response.data;
  },

  // Update login status
  updateLoginStatus: async (status) => {
    const response = await API.put('/commuter/login-status', status);
    return response.data;
  },
};

// Manager API functions
export const managerAPI = {
  // Get manager profile
  getProfile: async () => {
    const response = await API.get('/manager/profile');
    return response.data;
  },

  // Update manager profile
  updateProfile: async (profileData) => {
    const response = await API.put('/manager/profile', profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await API.put('/manager/password', passwordData);
    return response.data;
  },

  // Get dashboard stats
  getDashboardStats: async () => {
    const response = await API.get('/manager/dashboard');
    return response.data;
  },

  // Get all commuters
  getAllCommuters: async () => {
    const response = await API.get('/manager/all-commuters');
    return response.data;
  },

  // Update login status
  updateLoginStatus: async (status) => {
    const response = await API.put('/manager/login-status', status);
    return response.data;
  },
};

// Notification API functions
export const notificationAPI = {
  // Get all notifications
  getNotifications: async () => {
    const response = await API.get('/notifications');
    return response.data;
  },

  // Get unseen notifications count
  getUnseenCount: async () => {
    const response = await API.get('/notifications/unseen/count');
    return response.data;
  },

  // Create new notification (Admin)
  createNotification: async (notificationData) => {
    const response = await API.post('/notifications', notificationData);
    return response.data;
  },

  // Mark notification as seen
  markAsSeen: async (id) => {
    const response = await API.patch(`/notifications/${id}/seen`);
    return response.data;
  },

  // Mark all notifications as seen
  markAllAsSeen: async () => {
    const response = await API.patch('/notifications/mark-all-seen');
    return response.data;
  },
};

// Issue API functions
export const issueAPI = {
  // Report a new issue
  reportIssue: async (issueData) => {
    const response = await API.post('/issues/report', issueData);
    return response.data;
  },

  // Get active issues
  getActiveIssues: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    const response = await API.get(`/issues/active?${queryParams}`);
    return response.data;
  },

  // Get all issues (admin)
  getAllIssues: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    const response = await API.get(`/issues/all?${queryParams}`);
    return response.data;
  },

  // Update issue status (admin)
  updateIssueStatus: async (id, updateData) => {
    const response = await API.patch(`/issues/${id}/status`, updateData);
    return response.data;
  },

  // Get issue statistics
  getIssueStats: async () => {
    const response = await API.get('/issues/stats');
    return response.data;
  }
};

// Token management utilities
export const tokenUtils = {
  // Save token and user data
  saveAuthData: (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  // Get stored token
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Get stored user data
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Clear auth data
  clearAuthData: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export default API;
