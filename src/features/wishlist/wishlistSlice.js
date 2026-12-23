
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload

      if (
        !product?.id ||
        product.isActive === false ||
        state.items.some((item) => item.productId === product.id)
      ) {
        return
      }

      state.items.push({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        brand: product.brand || '',
        price: product.price,
        mrp: product.mrp,
        thumbnail: product.thumbnail || product.images?.[0] || '',
        stock: product.stock,
      })
    },

    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      )
    },

    clearWishlist: (state) => {
      state.items = []
    },
  },
})

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions

export default wishlistSlice.reducer
