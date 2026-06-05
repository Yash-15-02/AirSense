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

const airQualityService = {
  getAllRecords: async (page = 1, limit = 10) => {
    try {
      const response = await client.get('/airquality', { params: { page, limit } });
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getRecordsByCity: async (city, page = 1, limit = 100) => {
    try {
      const response = await client.get(`/airquality/${encodeURIComponent(city)}`, { params: { page, limit } });
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getTopCities: async () => {
    try {
      const response = await client.get('/airquality');
      return response.data.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
};

export default airQualityService;
