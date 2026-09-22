import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { orderApi } from '../api/orderApi';
import StatusBadge from '../components/StatusBadge';

const statusOrder = ['PLACED', 'CONFIRMED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY', 'DELIVERED'];

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await orderApi.getOrderById(id);
        setOrder(response.data);
      } catch (error) {
        console.error('Order details fetch failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const visibleStatus = useMemo(() => {
    if (!order?.status) return 'PLACED';
    return order.status;
  }, [order]);

  if (loading) {
    return <div className="page-block"><div className="loading-box">Loading order details...</div></div>;
  }

  if (!order) {
    return <div className="page-block"><div className="empty-box">Order not found.</div></div>;
  }

  const total = Number(order.totalAmount ?? order.total ?? 0);
  const items = order.items || [];
  const currentIndex = statusOrder.indexOf(visibleStatus);
  const orderId = order.orderId ?? order.id;

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Order Details</p>
          <h1>Order #{orderId}</h1>
        </div>
        <StatusBadge status={visibleStatus} />
      </div>

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Order Overview</h3>
          <div className="detail-row"><span>Order ID</span><strong>{orderId}</strong></div>
          <div className="detail-row"><span>User ID</span><strong>{order.userId}</strong></div>
          <div className="detail-row"><span>Created</span><strong>{new Date(order.createdAt || Date.now()).toLocaleString()}</strong></div>
          <div className="detail-row"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
        </div>

        <div className="detail-card">
          <h3>Progress</h3>
          <div className="status-timeline">
            {statusOrder.map((status, index) => (
              <div key={status} className={`timeline-step ${index <= currentIndex ? 'active' : ''}`}>
                <span>{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="order-items-table">
        <h3>Items</h3>
        <table>
          <thead>
            <tr>
              <th>Food Name</th>
              <th>Quantity</th>
              <th>Unit price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={`${order.id}-${item.itemId || item.id}`}>
                <td>{item.name || item.foodName || 'Food Item'}</td>
                <td>{item.quantity}</td>
                <td>${Number(item.unitPrice || item.price || 0).toFixed(2)}</td>
                <td>${(Number(item.unitPrice || item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderDetails;
