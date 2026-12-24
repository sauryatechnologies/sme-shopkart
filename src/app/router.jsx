
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import App from '../App.jsx'
import StoreLayout from '../components/layout/StoreLayout.jsx'

import ProtectedRoute from '../features/auth/ProtectedRoute.jsx'

import AccountPage from '../pages/AccountPage.jsx'
import AddressesPage from '../pages/AddressesPage.jsx'
import CartPage from '../pages/CartPage.jsx'
import CategoryPage from '../pages/CategoryPage.jsx'
import CheckoutPage from '../pages/CheckoutPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import OrderConfirmationPage from '../pages/OrderConfirmationPage.jsx'
import OrderDetailsPage from '../pages/OrderDetailsPage.jsx'
import OrdersPage from '../pages/OrdersPage.jsx'
import ProductDetailsPage from '../pages/ProductDetailsPage.jsx'
import ProductsPage from '../pages/ProductsPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import RegisterPage from '../pages/RegisterPage.jsx'
import WishlistPage from '../pages/WishlistPage.jsx'

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<StoreLayout />}>
          {/* Public shopping routes */}
          <Route path="/" element={<App />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/category/:categorySlug"
            element={<CategoryPage />}
          />
          <Route
            path="/product/:productSlug"
            element={<ProductDetailsPage />}
          />

          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />

          {/* Authentication routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected customer routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/account" element={<AccountPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/addresses" element={<AddressesPage />} />

            <Route path="/checkout" element={<CheckoutPage />} />

            <Route
              path="/order-confirmation/:orderId"
              element={<OrderConfirmationPage />}
            />

            <Route path="/orders" element={<OrdersPage />} />

            <Route
              path="/orders/:orderId"
              element={<OrderDetailsPage />}
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default AppRouter
