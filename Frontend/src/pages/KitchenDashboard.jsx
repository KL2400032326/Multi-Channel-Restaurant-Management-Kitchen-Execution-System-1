import { useEffect, useState } from 'react';
import { kitchenApi } from '../api/kitchenApi';
import { useAuth } from '../context/AuthContext';

function KitchenDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKitchenOrders = async () => {
      try {
        const response = await kitchenApi.getKitchenOrders();
        setOrders(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('Kitchen orders fetch failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchKitchenOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await kitchenApi.updateKitchenStatus(orderId, status);
      setOrders((current) =>
        current.map((order) =>
          order.id === orderId ? { ...order, status } : order,
        ),
      );
    } catch (error) {
      console.error('Kitchen status update failed:', error);
    }
  };

  const confirmedOrders = orders.filter((order) => order.status === 'CONFIRMED');
  const preparingOrders = orders.filter((order) => order.status === 'PREPARING');
  const readyOrders = orders.filter((order) => order.status === 'READY');

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Kitchen</p>
          <h1>Order execution dashboard</h1>
        </div>
      </div>

      {user && user.role !== 'ADMIN' && user.role !== 'STAFF' && (
        <div className="empty-box">Access denied.</div>
      )}

      {loading ? (
        <div className="loading-box">Loading kitchen orders...</div>
      ) : (
        <div className="kitchen-board">
          <section className="kitchen-column">
            <h2>CONFIRMED</h2>
            {confirmedOrders.length === 0 ? <div className="empty-box small">No confirmed orders.</div> : confirmedOrders.map((order) => (
              <div className="kitchen-card" key={order.id}>
                <p><strong>Order #{order.id}</strong></p>
                <p>{order.items?.map((item) => `${item.name} x${item.quantity}`).join(', ') || 'No items'}</p>
                <p>Total: ${Number(order.total || 0).toFixed(2)}</p>
                <button type="button" className="primary-btn" onClick={() => updateStatus(order.id, 'PREPARING')}>
                  Start Preparing
                </button>
              </div>
            ))}
          </section>

          <section className="kitchen-column">
            <h2>PREPARING</h2>
            {preparingOrders.length === 0 ? <div className="empty-box small">No orders in preparation.</div> : preparingOrders.map((order) => (
              <div className="kitchen-card" key={order.id}>
                <p><strong>Order #{order.id}</strong></p>
                <p>{order.items?.map((item) => `${item.name} x${item.quantity}`).join(', ') || 'No items'}</p>
                <p>Total: ${Number(order.total || 0).toFixed(2)}</p>
                <button type="button" className="primary-btn" onClick={() => updateStatus(order.id, 'READY')}>
                  Mark Ready
                </button>
              </div>
            ))}
          </section>

          <section className="kitchen-column">
            <h2>READY</h2>
            {readyOrders.length === 0 ? <div className="empty-box small">No ready orders.</div> : readyOrders.map((order) => (
              <div className="kitchen-card" key={order.id}>
                <p><strong>Order #{order.id}</strong></p>
                <p>{order.items?.map((item) => `${item.name} x${item.quantity}`).join(', ') || 'No items'}</p>
                <p>Total: ${Number(order.total || 0).toFixed(2)}</p>
                <p className="status-text">Status: READY</p>
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

export default KitchenDashboard;
