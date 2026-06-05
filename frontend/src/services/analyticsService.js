import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const analyticsService = {
  getMonthlyTrend: async () => {
    try {
      const response = await client.get('/analytics/monthly');
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getTopPollutedCities: async () => {
    try {
      const response = await client.get('/analytics/top-polluted');
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getLeastPollutedCities: async () => {
    try {
      const response = await client.get('/analytics/least-polluted');
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getPollutantDistribution: async () => {
    try {
      const response = await client.get('/analytics/pollutants');
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

export default analyticsService;
