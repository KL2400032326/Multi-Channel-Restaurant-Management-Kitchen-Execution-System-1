import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/orderApi';
import OrderCard from '../components/OrderCard';
import { useAuth } from '../context/AuthContext';

function MyOrders() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const userId = user?.userId ?? user?.id;
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const response = await orderApi.getOrdersByUser(userId);
        const responseData = response.data;
        setOrders(Array.isArray(responseData) ? responseData : responseData?.content || []);
      } catch (error) {
        console.error('Fetch orders failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">My Orders</p>
          <h1>Recent orders</h1>
        </div>
      </div>

      {loading ? (
        <div className="loading-box">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="empty-box">You have not placed any orders yet.</div>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <OrderCard
              key={order.orderId ?? order.id}
              order={order}
              onClick={() => navigate(`/orders/${order.orderId ?? order.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
