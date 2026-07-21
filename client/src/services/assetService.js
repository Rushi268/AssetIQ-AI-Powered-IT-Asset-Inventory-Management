// services/assetService.js
// Wraps all asset-related API calls, same pattern as authService.js.

import api from './api';

// params can include { search, status, category, page, limit }
export const getAssets = async (params = {}) => {
  const response = await api.get('/assets', { params });
  return response.data;
};

export const getAssetById = async (id) => {
  const response = await api.get(`/assets/${id}`);
  return response.data;
};

// formData is a FormData object (needed because this may include files)
export const createAsset = async (formData) => {
  const response = await api.post('/assets', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateAsset = async (id, formData) => {
  const response = await api.put(`/assets/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteAsset = async (id) => {
  const response = await api.delete(`/assets/${id}`);
  return response.data;
};
