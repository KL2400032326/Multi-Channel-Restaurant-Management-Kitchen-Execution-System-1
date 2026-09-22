import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/orderApi';
import CartItem from '../components/CartItem';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, updateQuantity, removeFromCart, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!cart.length) {
      return;
    }

    const userId = user?.userId ?? user?.id;
    if (!userId) {
      return;
    }

    const confirmed = window.confirm('Place this order now?');
    if (!confirmed) {
      return;
    }

    try {
      const response = await orderApi.createOrder({
        userId,
        items: cart.map((item) => ({
          itemId: item.id,
          quantity: item.quantity,
        })),
      });

      const orderId = response?.data?.id ?? response?.data?.orderId;
      clearCart();
      navigate(`/orders/${orderId}`);
    } catch (error) {
      console.error('Order creation failed:', error);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="page-block">
        <div className="empty-box">Your cart is empty. Add items from the menu.</div>
      </div>
    );
  }

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Cart</p>
          <h1>Your order</h1>
        </div>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={(itemId) => updateQuantity(itemId, 1)}
              onDecrease={(itemId) => updateQuantity(itemId, -1)}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <aside className="summary-card">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items</span>
            <strong>{cart.reduce((sum, item) => sum + item.quantity, 0)}</strong>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <strong>${Number(totalAmount || 0).toFixed(2)}</strong>
          </div>

          <div className="button-stack">
            <button type="button" className="secondary-btn" onClick={() => navigate('/menu')}>
              Continue Shopping
            </button>
            <button type="button" className="primary-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
