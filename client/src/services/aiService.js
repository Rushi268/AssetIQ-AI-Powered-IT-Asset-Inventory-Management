// services/aiService.js

import api from './api';

export const generateAIReport = async () => {
  const response = await api.post('/ai/report');
  return response.data;
};
