import api from './axios';

export const userApi = {
  getUserById: (id) => api.get(`/api/users/${id}`),
  getAllUsers: () => api.get('/api/users'),
};
