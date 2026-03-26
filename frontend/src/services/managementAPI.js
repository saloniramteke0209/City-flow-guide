import axios from 'axios';

// Create axios instance for management API
const managementAPI = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include auth token
managementAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('managementToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle auth errors
managementAPI.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('managementToken');
      localStorage.removeItem('managementData');
      window.location.href = '/management-login';
    }
    return Promise.reject(error);
  }
);

// Management Auth API functions
export const managementAuthAPI = {
  // Register new management user
  register: async (userData) => {
    const response = await managementAPI.post('/management-system/register', userData);
    return response.data;
  },

  // Login management user
  login: async (credentials) => {
    const response = await managementAPI.post('/management-system/login', credentials);
    return response.data;
  },

  // Get management profile
  getProfile: async () => {
    const response = await managementAPI.get('/management-system/profile');
    return response.data;
  },

  // Update management profile
  updateProfile: async (profileData) => {
    const response = await managementAPI.put('/management-system/profile', profileData);
    return response.data;
  },

  // Update location
  updateLocation: async (locationData) => {
    const response = await managementAPI.put('/management-system/location', locationData);
    return response.data;
  },

  // Get dashboard data
  getDashboard: async () => {
    const response = await managementAPI.get('/management-system/dashboard');
    return response.data;
  },

  // Get active management users
  getActiveUsers: async () => {
    const response = await managementAPI.get('/management-system/active-management');
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await managementAPI.post('/management-system/logout');
    return response.data;
  }
};

// Incident Management API functions
export const incidentAPI = {
  // Get all incidents
  getAll: async (params = {}) => {
    const response = await managementAPI.get('/incidents', { params });
    return response.data;
  },

  // Get incident by ID
  getById: async (id) => {
    const response = await managementAPI.get(`/incidents/${id}`);
    return response.data;
  },

  // Create new incident
  create: async (incidentData) => {
    const response = await managementAPI.post('/incidents', incidentData);
    return response.data;
  },

  // Update incident
  update: async (id, incidentData) => {
    const response = await managementAPI.put(`/incidents/${id}`, incidentData);
    return response.data;
  },

  // Delete incident
  delete: async (id) => {
    const response = await managementAPI.delete(`/incidents/${id}`);
    return response.data;
  },

  // Assign incident
  assign: async (id, assignmentData) => {
    const response = await managementAPI.post(`/incidents/${id}/assign`, assignmentData);
    return response.data;
  },

  // Add action to incident
  addAction: async (id, actionData) => {
    const response = await managementAPI.post(`/incidents/${id}/actions`, actionData);
    return response.data;
  },

  // Add resource to incident
  addResource: async (id, resourceData) => {
    const response = await managementAPI.post(`/incidents/${id}/resources`, resourceData);
    return response.data;
  },

  // Resolve incident
  resolve: async (id, resolutionData) => {
    const response = await managementAPI.post(`/incidents/${id}/resolve`, resolutionData);
    return response.data;
  },

  // Get incident statistics
  getStats: async (params = {}) => {
    const response = await managementAPI.get('/incidents/stats', { params });
    return response.data;
  }
};

export default managementAPI;
