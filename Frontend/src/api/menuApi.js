import api from './axios';

export const menuApi = {
  getAll: () => api.get('/api/menu'),
  getById: (id) => api.get(`/api/menu/${id}`),
  getByStatus: (status) => api.get('/api/menu', { params: { status } }),
  create: (payload) => api.post('/api/menu', payload),
  update: (id, payload) => api.put(`/api/menu/${id}`, payload),
  remove: (id) => api.delete(`/api/menu/${id}`),
  updateAvailability: (id, availabilityStatus) =>
    api.patch(`/api/menu/${id}/availability`, { availabilityStatus }),
};
