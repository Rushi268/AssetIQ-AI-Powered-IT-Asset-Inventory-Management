// services/api.js
//
// A single Axios instance used by the whole app, instead of calling
// axios directly everywhere. This lets us do two things in one place:
//   1. Automatically attach the login token to every request.
//   2. Automatically log the user out if the token is invalid/expired.

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach the token (if we have one) to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the server ever responds with 401 (invalid/expired token),
// clear the saved login and send the user back to the login page
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
