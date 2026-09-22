import { useEffect, useState } from 'react';
import { menuApi } from '../api/menuApi';
import FoodCard from '../components/FoodCard';
import { useCart } from '../context/CartContext';

function Menu() {
  const { addToCart } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await menuApi.getAll();
        const menuItems = Array.isArray(response.data) ? response.data : [];
        setItems(menuItems);
      } catch (error) {
        console.error('Menu fetch failed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const handleAddToCart = (item) => {
    if (item.availabilityStatus !== 'AVAILABLE') {
      return;
    }

    addToCart({
      id: item.id,
      name: item.name,
      price: Number(item.price || 0),
      availabilityStatus: item.availabilityStatus,
    });
  };

  return (
    <div className="page-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Restaurant Menu</p>
          <h1>Fresh dishes for every craving</h1>
        </div>
      </div>

      {loading ? (
        <div className="loading-box">Loading menu...</div>
      ) : items.length === 0 ? (
        <div className="empty-box">No menu items are currently available.</div>
      ) : (
        <div className="food-grid">
          {items.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={handleAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
