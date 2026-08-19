import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import PublicDashboard from "./pages/PublicDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

// ==============================
// CUSTOMER PAGES
// ==============================
import Home from "./pages/Home";
import Products from "./pages/Products";
import CategoryProducts from "./pages/CategoryProducts";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import ShippingTracking from "./pages/ShippingTracking";
import ReturnRequest from "./pages/ReturnRequest";
import Returns from "./pages/Returns";

// ==============================
// ADMIN PAGES
// ==============================
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminProducts from "./pages/AdminProducts";
import AdminCategories from "./pages/AdminCategories";
import AdminOrders from "./pages/AdminOrders";
import AdminShipping from "./pages/AdminShipping";
import AdminReturns from "./pages/AdminReturns";

// ==============================
// COMMON
// ==============================
import Navbar from "./components/Navbar";


// ==========================================
// PROTECTED LAYOUT
// LOGIN REQUIRED
// Navbar itself renders <Outlet /> internally
// (inside its mainWrapper div), so we must NOT
// render another <Outlet /> here — that was
// causing the page to appear twice.
// ==========================================
function ProtectedLayout() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Navbar />;
}


// ==========================================
// ADMIN ROUTE
// ADMIN ONLY
// ==========================================
function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("userRole");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "Admin") {
    return <Navigate to="/home" replace />;
  }

  return children;
}


// ==========================================
// APP
// ==========================================
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =====================================
            PUBLIC
        ===================================== */}

        <Route
          path="/"
          element={<PublicDashboard />}
        />
        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =====================================
            PROTECTED AREA
        ===================================== */}

        <Route element={<ProtectedLayout />}>

          {/* CUSTOMER HOME */}
          <Route
            path="/home"
            element={<Home />}
          />

          {/* ALL PRODUCTS */}
          <Route
            path="/products"
            element={<Products />}
          />

          {/* CATEGORY PRODUCTS */}
          <Route
            path="/category/:id"
            element={<CategoryProducts />}
          />

          {/* PRODUCT DETAILS */}
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* CART */}
          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* CHECKOUT */}
          <Route
            path="/checkout"
            element={<Checkout />}
          />

          {/* ORDERS */}
          <Route
            path="/orders"
            element={<Orders />}
          />

          {/* ORDER DETAILS */}
          <Route
            path="/orders/:id"
            element={<OrderDetails />}
          />

          {/* SHIPPING */}
          <Route
            path="/shipping/:orderId"
            element={<ShippingTracking />}
          />

          {/* RETURN REQUEST */}
          <Route
            path="/return/:orderId"
            element={<ReturnRequest />}
          />

          {/* MY RETURNS */}
          <Route
            path="/returns"
            element={<Returns />}
          />


          {/* =================================
              ADMIN DASHBOARD
          ================================= */}

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* ADMIN USERS */}
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminUsers />
              </AdminRoute>
            }
          />

          {/* ADMIN PRODUCTS */}
          <Route
            path="/admin/products"
            element={
              <AdminRoute>
                <AdminProducts />
              </AdminRoute>
            }
          />

          {/* ADMIN CATEGORIES */}
          <Route
            path="/admin/categories"
            element={
              <AdminRoute>
                <AdminCategories />
              </AdminRoute>
            }
          />

          {/* ADMIN ORDERS */}
          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <AdminOrders />
              </AdminRoute>
            }
          />

          {/* ADMIN SHIPPING */}
          <Route
            path="/admin/shipping"
            element={
              <AdminRoute>
                <AdminShipping />
              </AdminRoute>
            }
          />

          {/* ADMIN RETURNS */}
          <Route
            path="/admin/returns"
            element={
              <AdminRoute>
                <AdminReturns />
              </AdminRoute>
            }
          />

        </Route>


        {/* =====================================
            UNKNOWN URL
        ===================================== */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;