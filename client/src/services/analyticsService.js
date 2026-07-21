// services/analyticsService.js

import api from './api';

export const getSummary = async () => {
  const response = await api.get('/analytics/summary');
  return response.data;
};
