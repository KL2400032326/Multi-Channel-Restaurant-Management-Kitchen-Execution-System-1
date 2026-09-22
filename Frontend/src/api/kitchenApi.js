import api from './axios';

export const kitchenApi = {
  getKitchenOrders: () => api.get('/api/kitchen/orders'),
  getKitchenOrderById: (id) => api.get(`/api/kitchen/orders/${id}`),
  updateKitchenStatus: (id, status) =>
    api.put(`/api/kitchen/orders/${id}/status`, { status }),
};
