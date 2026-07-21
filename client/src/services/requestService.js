// services/requestService.js
// Wraps the asset request API calls (both employee and admin sides).

import api from './api';

// Employee
export const createRequest = async (data) => {
  const response = await api.post('/requests', data);
  return response.data;
};

export const getMyRequests = async () => {
  const response = await api.get('/requests/my');
  return response.data;
};

// Admin
export const getAllRequests = async () => {
  const response = await api.get('/requests');
  return response.data;
};

export const approveRequest = async (id, assetId) => {
  const response = await api.put(`/requests/${id}/approve`, { assetId });
  return response.data;
};

export const rejectRequest = async (id, adminNote) => {
  const response = await api.put(`/requests/${id}/reject`, { adminNote });
  return response.data;
};
