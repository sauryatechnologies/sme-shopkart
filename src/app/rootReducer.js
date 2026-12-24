
import { combineReducers } from '@reduxjs/toolkit'

import cartReducer from '../features/cart/cartSlice.js'
import wishlistReducer from '../features/wishlist/wishlistSlice.js'
import ordersReducer from '../features/orders/ordersSlice.js'
import addressesReducer from '../features/addresses/addressesSlice.js'
import authReducer from '../features/auth/authSlice.js'

const rootReducer = combineReducers({
  cart: cartReducer,
  wishlist: wishlistReducer,
  orders: ordersReducer,
  addresses: addressesReducer,
  auth: authReducer,
})

export default rootReducer
