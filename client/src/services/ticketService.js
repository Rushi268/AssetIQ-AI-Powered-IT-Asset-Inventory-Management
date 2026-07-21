// services/ticketService.js
// Wraps the maintenance ticket API calls (both employee and admin sides).

import api from './api';

// Employee
export const createTicket = async (data) => {
  const response = await api.post('/tickets', data);
  return response.data;
};

export const getMyTickets = async () => {
  const response = await api.get('/tickets/my');
  return response.data;
};

// Admin
export const getAllTickets = async (status = '') => {
  const response = await api.get('/tickets', { params: status ? { status } : {} });
  return response.data;
};

export const updateTicketStatus = async (id, data) => {
  const response = await api.put(`/tickets/${id}`, data);
  return response.data;
};
