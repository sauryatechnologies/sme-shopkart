
export const APP_NAME = 'SME ShopKart'

export const APP_ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAILS: '/products/:productId',
  CATEGORY_DETAILS: '/categories/:categorySlug',
  CART: '/cart',
  WISHLIST: '/wishlist',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  ORDER_DETAILS: '/orders/:orderId',
  ADDRESSES: '/addresses',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
}

export const STORAGE_KEYS = {
  CART: 'cart',
  WISHLIST: 'wishlist',
  PREFERENCES: 'preferences',
  AUTH: 'auth',
  ADDRESSES: 'addresses',
  ORDERS: 'orders',
}

export const DATA_SOURCES = {
  STATIC: 'static',
  API: 'api',
}
