import StatusBadge from './StatusBadge';

function OrderCard({ order, onClick }) {
  const items = order.items || [];
  const total = Number(order.totalAmount ?? order.total ?? 0);
  const orderId = order.orderId ?? order.id;

  return (
    <button type="button" className="order-card" onClick={onClick}>
      <div className="order-card-header">
        <div>
          <span className="muted">Order #</span>
          <strong>{orderId}</strong>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="order-card-content">
        <p><strong>Total:</strong> ${total.toFixed(2)}</p>
        <p><strong>Items:</strong> {items.length}</p>
        <p><strong>Created:</strong> {new Date(order.createdAt || order.created_date || Date.now()).toLocaleString()}</p>
      </div>
    </button>
  );
}

export default OrderCard;
