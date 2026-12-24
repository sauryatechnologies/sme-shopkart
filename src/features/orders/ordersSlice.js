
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
        const order = action.payload

        if (!order.customerId) return

        state.items.unshift(order)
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
      const { customerId, orderId, status } = action.payload

      if (!customerId) return

      const order = state.items.find(
        (item) =>
          item.id === orderId &&
          item.customerId === customerId,
      )

      if (!order) return

      if (!Object.values(ORDER_STATUS).includes(status)) {
        return
      }

      order.status = status
      order.updatedAt = new Date().toISOString()
    },

    cancelOrder: (state, action) => {
      const { customerId, orderId } = action.payload

      if (!customerId) return

      const order = state.items.find(
        (item) =>
          item.id === orderId &&
          item.customerId === customerId,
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
