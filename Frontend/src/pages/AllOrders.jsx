import { useEffect, useState } from 'react';
import { orderApi } from '../api/orderApi';

function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await orderApi.getAllOrders();
      setOrders(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('All orders fetch failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (orderId, status) => {
    if (!orderId) {
      console.error('Missing orderId for status update');
      return;
    }

    try {
      await orderApi.updateOrderStatus(orderId, status);
      fetchOrders();
    } catch (error) {
      console.error('Update order status failed:', error);
    }
  };

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">All Orders</p>
          <h1>Order management</h1>
        </div>
      </div>

      {loading ? (
        <div className="loading-box">Loading orders...</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Total</th>
                <th>Status</th>
                <th>Created Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderId ?? order.id}>
                  <td>{order.orderId ?? order.id}</td>
                  <td>{order.userId}</td>
                  <td>${Number(order.totalAmount ?? order.total ?? 0).toFixed(2)}</td>
                  <td>{order.status}</td>
                  <td>{new Date(order.createdAt || Date.now()).toLocaleString()}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(event) => updateOrderStatus(order.orderId ?? order.id, event.target.value)}
                    >
                      <option value="PLACED">PLACED</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="PREPARING">PREPARING</option>
                      <option value="READY">READY</option>
                      <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AllOrders;
