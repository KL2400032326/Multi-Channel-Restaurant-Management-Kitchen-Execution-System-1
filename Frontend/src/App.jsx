import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AdminDashboard from './pages/AdminDashboard';
import AllOrders from './pages/AllOrders';
import Cart from './pages/Cart';
import KitchenDashboard from './pages/KitchenDashboard';
import Login from './pages/Login';
import Menu from './pages/Menu';
import MenuManagement from './pages/MenuManagement';
import MyOrders from './pages/MyOrders';
import OrderDetails from './pages/OrderDetails';
import Profile from './pages/Profile';
import Register from './pages/Register';
import Users from './pages/Users';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/menu" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN', 'STAFF']}><Menu /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><Cart /></ProtectedRoute>} />
              <Route path="/my-orders" element={<ProtectedRoute allowedRoles={['CUSTOMER']}><MyOrders /></ProtectedRoute>} />
              <Route path="/orders/:id" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN', 'STAFF']}><OrderDetails /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN', 'STAFF']}><Profile /></ProtectedRoute>} />

              <Route path="/kitchen" element={<ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}><KitchenDashboard /></ProtectedRoute>} />

              <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/menu" element={<ProtectedRoute allowedRoles={['ADMIN']}><MenuManagement /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}><AllOrders /></ProtectedRoute>} />
              <Route path="/users" element={<ProtectedRoute allowedRoles={['ADMIN']}><Users /></ProtectedRoute>} />

              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App
