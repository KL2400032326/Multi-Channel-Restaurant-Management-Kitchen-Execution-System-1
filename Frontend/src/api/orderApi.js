import api from './axios';

export const orderApi = {
  createOrder: (payload) => api.post('/api/orders', payload),
  getOrderById: (id) => api.get(`/api/orders/${id}`),
  getOrdersByUser: (userId) => api.get(`/api/orders/user/${userId}`),
  getAllOrders: () => api.get('/api/orders'),
  updateOrderStatus: (orderId, status) => api.put(`/api/orders/${orderId}/status`, { status }),
};
