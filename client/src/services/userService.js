// services/userService.js
// Wraps the user/employee management API calls (admin only).

import api from './api';

export const getEmployees = async () => {
  const response = await api.get('/users');
  return response.data;
};

export const getEmployeeById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const updateEmployee = async (id, data) => {
  const response = await api.put(`/users/${id}`, data);
  return response.data;
};
