import api from '../services/api';

export const getProfile = () => api.get('/users/profile');
