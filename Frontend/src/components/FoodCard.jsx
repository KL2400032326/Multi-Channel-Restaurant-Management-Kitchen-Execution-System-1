function FoodCard({ item, onAddToCart }) {
  const isAvailable = item.availabilityStatus === 'AVAILABLE';

  return (
    <article className="food-card">
      <div className="food-card-header">
        <div>
          <h3>{item.name}</h3>
        </div>
        <span className={`status-pill ${isAvailable ? 'available' : 'unavailable'}`}>
          {isAvailable ? 'Available' : 'UNAVAILABLE'}
        </span>
      </div>

      <p className="food-description">{item.description}</p>

      <div className="food-card-footer">
        <div className="price-block">
          <span className="price-label">Price</span>
          <strong>${Number(item.price || 0).toFixed(2)}</strong>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => onAddToCart(item)}
          disabled={!isAvailable}
        >
          {isAvailable ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
