import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const customerLinks = [
  { to: '/menu', label: 'Menu' },
  { to: '/cart', label: 'Cart' },
  { to: '/my-orders', label: 'My Orders' },
  { to: '/profile', label: 'Profile' },
];

const adminLinks = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/menu', label: 'Menu Management' },
  { to: '/admin/orders', label: 'All Orders' },
  { to: '/kitchen', label: 'Kitchen' },
  { to: '/users', label: 'Users' },
  { to: '/profile', label: 'Profile' },
];

const staffLinks = [
  { to: '/menu', label: 'Menu' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/kitchen', label: 'Kitchen' },
  { to: '/profile', label: 'Profile' },
];

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const links = !user ? [] : user.role === 'ADMIN' ? adminLinks : user.role === 'STAFF' ? staffLinks : customerLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) {
    return (
      <nav className="topbar">
        <div className="brand-wrap">
          <span className="brand">Little Lotus</span>
        </div>
      </nav>
    );
  }

  return (
    <nav className="topbar">
      <div className="brand-wrap">
        <span className="brand">Little Lotus</span>
      </div>

      <div className="nav-links">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="nav-actions">
        {user?.role === 'CUSTOMER' && (
          <NavLink to="/cart" className="cart-pill">
            Cart <span>{totalItems}</span>
          </NavLink>
        )}
        <span className="user-greeting">{user?.name}</span>
        <button type="button" className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
