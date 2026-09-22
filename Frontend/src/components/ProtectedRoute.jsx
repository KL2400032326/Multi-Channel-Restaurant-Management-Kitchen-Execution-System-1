import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const allowedRoutes = {
  CUSTOMER: ['/menu', '/cart', '/my-orders', '/orders', '/profile'],
  ADMIN: ['/menu', '/admin', '/admin/menu', '/admin/orders', '/kitchen', '/users', '/profile'],
  STAFF: ['/menu', '/kitchen', '/admin/orders', '/profile'],
};

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const role = user?.role;
  const currentPath = location.pathname;

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <div className="access-denied">Access Denied</div>;
  }

  if (role && allowedRoutes[role]) {
    const isAllowed = allowedRoutes[role].some((route) => {
      if (route === '/orders') {
        return currentPath.startsWith('/orders/');
      }
      return currentPath === route || currentPath.startsWith(`${route}/`);
    });

    if (!isAllowed) {
      return <div className="access-denied">Access Denied</div>;
    }
  }

  return children;
}

export default ProtectedRoute;
