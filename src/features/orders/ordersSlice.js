
import { createSlice, nanoid } from '@reduxjs/toolkit'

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
          status: 'PLACED',
        },
      }),
    },

    clearOrders: (state) => {
      state.items = []
    },
  },
})

export const { createOrder, clearOrders } = ordersSlice.actions

export default ordersSlice.reducer
