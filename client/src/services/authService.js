// services/authService.js
// Wraps the auth-related API calls. Components never call axios directly -
// they call these functions instead, which keeps components simple and
// keeps all the "how do I talk to the backend" logic in one place.

import api from './api';

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};
