
export const selectOrders = (state) => state.orders.items

export const selectOrderCount = (state) =>
  selectOrders(state).length

export const selectLatestOrder = (state) =>
  selectOrders(state)[0] || null

export const selectOrderById = (state, orderId) =>
  selectOrders(state).find((order) => order.id === orderId) || null
