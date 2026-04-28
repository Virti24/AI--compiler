import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // User APIs
  register: async (userData) => {
    try {
      const response = await api.post('/api/users/register', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Registration failed';
    }
  },

  login: async (credentials) => {
    try {
      const response = await api.post('/api/users/login', credentials);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Login failed';
    }
  },

  // Code APIs
  submitCode: async (codeData) => {
    try {
      const response = await api.post('/api/code/submit', codeData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Code submission failed';
    }
  },

  getCodeHistory: async (userId) => {
    try {
      const response = await api.get(`/api/code/history/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch code history';
    }
  },

  getSubmission: async (submissionId) => {
    try {
      const response = await api.get(`/api/code/${submissionId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch submission';
    }
  },

  // AI APIs
  generateRecommendation: async (submissionId) => {
    try {
      const response = await api.post(`/api/ai/recommend/${submissionId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to generate AI recommendation';
    }
  },

  getRecommendations: async (submissionId) => {
    try {
      const response = await api.get(`/api/ai/${submissionId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch AI recommendations';
    }
  },
};

export default api;
