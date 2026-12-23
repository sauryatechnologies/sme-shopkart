
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload

      if (!product?.id || product.stock <= 0 || product.isActive === false) {
        return
      }

      const requestedQuantity = Math.max(
        1,
        Math.floor(Number(quantity) || 1),
      )

      const existingItem = state.items.find(
        (item) => item.productId === product.id,
      )

      if (existingItem) {
        existingItem.quantity = Math.min(
          existingItem.quantity + requestedQuantity,
          product.stock,
        )
        existingItem.stock = product.stock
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
        quantity: Math.min(requestedQuantity, product.stock),
      })
    },

    updateCartQuantity: (state, action) => {
      const { productId, quantity } = action.payload

      const item = state.items.find(
        (cartItem) => cartItem.productId === productId,
      )

      if (!item) return

      const requestedQuantity = Math.floor(Number(quantity))

      if (!Number.isFinite(requestedQuantity) || requestedQuantity <= 0) {
        return
      }

      item.quantity = Math.min(requestedQuantity, item.stock)
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      )
    },

    clearCart: (state) => {
      state.items = []
    },
  },
})

export const {
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer
