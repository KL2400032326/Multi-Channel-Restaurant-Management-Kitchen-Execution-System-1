function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div>
        <h4>{item.name}</h4>
        <p>${Number(item.price || 0).toFixed(2)} each</p>
      </div>

      <div className="cart-controls">
        <button type="button" onClick={() => onDecrease(item.id)}>-</button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => onIncrease(item.id)}>+</button>
      </div>

      <div className="cart-subtotal">${(item.price * item.quantity).toFixed(2)}</div>

      <button type="button" className="remove-btn" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;
