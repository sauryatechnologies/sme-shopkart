
import { createSlice, nanoid } from '@reduxjs/toolkit'

import { ORDER_STATUS } from './orderConstants.js'

const initialState = {
  items: [],
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,

  reducers: {
    createOrder: {
      reducer: (state, action) => {
        state.items.unshift(action.payload)
      },

      prepare: (orderData) => ({
        payload: {
          ...orderData,
          id: `ORD-${nanoid(10).toUpperCase()}`,
          createdAt: new Date().toISOString(),
          status: ORDER_STATUS.PLACED,
        },
      }),
    },

    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload

      const order = state.items.find(
        (item) => item.id === orderId,
      )

      if (!order) return

      if (!Object.values(ORDER_STATUS).includes(status)) {
        return
      }

      order.status = status
      order.updatedAt = new Date().toISOString()
    },

    cancelOrder: (state, action) => {
      const order = state.items.find(
        (item) => item.id === action.payload,
      )

      if (!order) return

      const cancellableStatuses = [
        ORDER_STATUS.PLACED,
        ORDER_STATUS.CONFIRMED,
      ]

      if (!cancellableStatuses.includes(order.status)) {
        return
      }

      order.status = ORDER_STATUS.CANCELLED
      order.updatedAt = new Date().toISOString()
    },

    clearOrders: (state) => {
      state.items = []
    },
  },
})

export const {
  createOrder,
  updateOrderStatus,
  cancelOrder,
  clearOrders,
} = ordersSlice.actions

export default ordersSlice.reducer
