import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider }          from "./context/CartContext";

// Layout
import Navbar  from "./components/layout/Navbar";
import Footer  from "./components/layout/Footer";

// Public pages
import HomePage         from "./pages/public/HomePage";
import VehiclesPage     from "./pages/public/VehiclesPage";
import VehicleDetailPage from "./pages/public/VehicleDetailPage";
import PartsPage        from "./pages/public/PartsPage";
import PartDetailPage   from "./pages/public/PartDetailPage";
import LoginPage        from "./pages/public/LoginPage";

// Customer pages
import CartPage         from "./pages/customer/CartPage";
import CheckoutPage     from "./pages/customer/CheckoutPage";
import OrderSuccessPage from "./pages/customer/OrderSuccessPage";
import MyOrdersPage     from "./pages/customer/MyOrdersPage";
import OrderDetailPage  from "./pages/customer/OrderDetailPage";
import ProfilePage      from "./pages/customer/ProfilePage";

// Admin pages
import AdminDashboard   from "./pages/admin/AdminDashboard";
import ManageVehicles   from "./pages/admin/ManageVehicles";
import VehicleForm      from "./pages/admin/VehicleForm";
import ManageParts      from "./pages/admin/ManageParts";
import PartForm         from "./pages/admin/PartForm";
import ManageOrders     from "./pages/admin/ManageOrders";

// Route guards
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user?.role === "admin" ? children : <Navigate to="/" replace />;
};

const AppRoutes = () => (
  <>
    <Navbar />
    <main>
      <Routes>
        {/* Public */}
        <Route path="/"            element={<HomePage />} />
        <Route path="/vehicles"    element={<VehiclesPage />} />
        <Route path="/vehicles/:id" element={<VehicleDetailPage />} />
        <Route path="/parts"       element={<PartsPage />} />
        <Route path="/parts/:id"   element={<PartDetailPage />} />
        <Route path="/login"       element={<LoginPage />} />

        {/* Customer */}
        <Route path="/cart"        element={<PrivateRoute><CartPage /></PrivateRoute>} />
        <Route path="/checkout"    element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
        <Route path="/order-success/:id" element={<PrivateRoute><OrderSuccessPage /></PrivateRoute>} />
        <Route path="/my-orders"   element={<PrivateRoute><MyOrdersPage /></PrivateRoute>} />
        <Route path="/my-orders/:id" element={<PrivateRoute><OrderDetailPage /></PrivateRoute>} />
        <Route path="/profile"     element={<PrivateRoute><ProfilePage /></PrivateRoute>} />

        {/* Admin */}
        <Route path="/admin"               element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/vehicles"      element={<AdminRoute><ManageVehicles /></AdminRoute>} />
        <Route path="/admin/vehicles/new"  element={<AdminRoute><VehicleForm /></AdminRoute>} />
        <Route path="/admin/vehicles/:id/edit" element={<AdminRoute><VehicleForm /></AdminRoute>} />
        <Route path="/admin/parts"         element={<AdminRoute><ManageParts /></AdminRoute>} />
        <Route path="/admin/parts/new"     element={<AdminRoute><PartForm /></AdminRoute>} />
        <Route path="/admin/parts/:id/edit" element={<AdminRoute><PartForm /></AdminRoute>} />
        <Route path="/admin/orders"        element={<AdminRoute><ManageOrders /></AdminRoute>} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <Footer />
  </>
);

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
    </AuthProvider>
  );
}