import { useEffect, useState } from 'react';
import { menuApi } from '../api/menuApi';
import { orderApi } from '../api/orderApi';

function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    totalOrders: 0,
    activeOrders: 0,
    readyOrders: 0,
    totalMenuItems: 0,
    availableMenuItems: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [ordersResponse, menuResponse] = await Promise.all([
          orderApi.getAllOrders(),
          menuApi.getAll(),
        ]);

        const orders = Array.isArray(ordersResponse.data) ? ordersResponse.data : [];
        const menuItems = Array.isArray(menuResponse.data) ? menuResponse.data : [];

        setMetrics({
          totalOrders: orders.length,
          activeOrders: orders.filter((order) => ['PLACED', 'CONFIRMED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY'].includes(order.status)).length,
          readyOrders: orders.filter((order) => order.status === 'READY').length,
          totalMenuItems: menuItems.length,
          availableMenuItems: menuItems.filter((item) => item.availabilityStatus === 'AVAILABLE').length,
        });
      } catch (error) {
        console.error('Dashboard data fetch failed:', error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Operational overview</h1>
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <p>Total Orders</p>
          <h2>{metrics.totalOrders}</h2>
        </div>
        <div className="metric-card">
          <p>Active Orders</p>
          <h2>{metrics.activeOrders}</h2>
        </div>
        <div className="metric-card">
          <p>Ready Orders</p>
          <h2>{metrics.readyOrders}</h2>
        </div>
        <div className="metric-card">
          <p>Total Menu Items</p>
          <h2>{metrics.totalMenuItems}</h2>
        </div>
        <div className="metric-card">
          <p>Available Menu Items</p>
          <h2>{metrics.availableMenuItems}</h2>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
