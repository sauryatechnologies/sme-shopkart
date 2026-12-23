
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'

import App from '../App.jsx'
import StoreLayout from '../components/layout/StoreLayout.jsx'

import CartPage from '../pages/CartPage.jsx'
import CategoryPage from '../pages/CategoryPage.jsx'
import CheckoutPage from '../pages/CheckoutPage.jsx'
import ComingSoonPage from '../pages/ComingSoonPage.jsx'
import OrderConfirmationPage from '../pages/OrderConfirmationPage.jsx'
import OrderDetailsPage from '../pages/OrderDetailsPage.jsx'
import OrdersPage from '../pages/OrdersPage.jsx'
import ProductDetailsPage from '../pages/ProductDetailsPage.jsx'
import ProductsPage from '../pages/ProductsPage.jsx'
import WishlistPage from '../pages/WishlistPage.jsx'

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<StoreLayout />}>
          <Route path="/" element={<App />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/category/:categorySlug" element={<CategoryPage />} />
          <Route path="/product/:productSlug" element={<ProductDetailsPage />} />

          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />

          <Route path="/checkout" element={<CheckoutPage />} />

          <Route
            path="/order-confirmation/:orderId"
            element={<OrderConfirmationPage />}
          />

          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />

          <Route path="/login" element={<ComingSoonPage />} />
          <Route path="/register" element={<ComingSoonPage />} />
          <Route path="/profile" element={<ComingSoonPage />} />
          <Route path="/addresses" element={<ComingSoonPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default AppRouter
