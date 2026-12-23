
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'

import App from '../App.jsx'
import StoreLayout from '../components/layout/StoreLayout.jsx'
import CategoryPage from '../pages/CategoryPage.jsx'
import ComingSoonPage from '../pages/ComingSoonPage.jsx'
import ProductsPage from '../pages/ProductsPage.jsx'

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<StoreLayout />}>
          {/* Homepage */}
          <Route path="/" element={<App />} />

          {/* Shopping pages */}
          <Route path="/products" element={<ProductsPage />} />
          <Route
            path="/category/:categorySlug"
            element={<CategoryPage />}
          />
          <Route
            path="/product/:productSlug"
            element={<ComingSoonPage />}
          />

          {/* Customer pages */}
          <Route path="/login" element={<ComingSoonPage />} />
          <Route path="/register" element={<ComingSoonPage />} />
          <Route path="/profile" element={<ComingSoonPage />} />
          <Route path="/orders" element={<ComingSoonPage />} />
          <Route path="/orders/:orderId" element={<ComingSoonPage />} />
          <Route path="/wishlist" element={<ComingSoonPage />} />
          <Route path="/cart" element={<ComingSoonPage />} />
          <Route path="/checkout" element={<ComingSoonPage />} />
          <Route path="/addresses" element={<ComingSoonPage />} />

          {/* Unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default AppRouter
