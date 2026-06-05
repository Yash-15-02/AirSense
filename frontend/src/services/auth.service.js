import api from './api';

const login = (credentials) => api.post('/auth/login', credentials);
const register = (data) => api.post('/auth/register', data);

export default { login, register };
