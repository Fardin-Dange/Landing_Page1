import axios from 'axios';

// Detect environment and set appropriate API URL
const getApiBaseUrl = () => {
  // Always use the full backend URL for production
  if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    return 'https://landing-page1-3uca-9jsghzf92-fardin-danges-projects-3d973147.vercel.app';
  }
  
  // Development - use environment variable or localhost
  return import.meta.env.VITE_API_URL || 'http://localhost:5000';
};

const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // Add timeout for better error handling
  timeout: 10000,
  withCredentials: true, // Important for CORS
});

// Add request interceptor for better error handling
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.config.method?.toUpperCase(), response.config.url, response.status);
    return response;
  },
  (error) => {
    console.error('Response Error:', error.response?.status, error.response?.data, error.message);
    
    // Handle CORS errors specifically
    if (error.message?.includes('CORS') || error.message?.includes('Network Error')) {
      console.warn('CORS/Network Error detected - this might be a deployment issue');
    }
    
    // Provide more detailed error information
    const errorMessage = error.response?.data?.message || 
                      error.response?.data?.error || 
                      error.message || 
                      'Request failed. Please try again.';
    
    return Promise.reject({
      message: errorMessage,
      status: error.response?.status,
      data: error.response?.data,
      isCorsError: error.message?.includes('CORS') || error.message?.includes('Network Error')
    });
  }
);

// Partner API endpoints
export const partnerAPI = {
  apply: async (partnerData) => {
    try {
      const response = await api.post('/api/partner/apply', partnerData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

// Contact API endpoints
export const contactAPI = {
  submit: async (contactData) => {
    try {
      const response = await api.post('/api/contacts', contactData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  submitSupport: async (supportData) => {
    try {
      const response = await api.post('/api/support-tickets', supportData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  getSupportTickets: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters).toString();
      const url = params ? `/api/support-tickets?${params}` : '/api/support-tickets';
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  updateTicketStatus: async (ticketId, status) => {
    try {
      const response = await api.put(`/api/support-tickets/${ticketId}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

// Subscribe API endpoints
export const subscribeAPI = {
  subscribe: async (email) => {
    try {
      const response = await api.post('/api/subscribe', { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default api;
