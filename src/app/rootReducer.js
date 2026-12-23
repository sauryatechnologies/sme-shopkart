
import { combineReducers } from '@reduxjs/toolkit'

import cartReducer from '../features/cart/cartSlice.js'
import wishlistReducer from '../features/wishlist/wishlistSlice.js'

const rootReducer = combineReducers({
  cart: cartReducer,
  wishlist: wishlistReducer,
})

export default rootReducer
