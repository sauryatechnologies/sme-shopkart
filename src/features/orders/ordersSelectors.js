
export const selectOrders = (state) => {
  const customerId = state.auth.customer?.id

  if (!customerId) return []

  return state.orders.items.filter(
    (order) => order.customerId === customerId,
  )
}

export const selectOrderCount = (state) =>
  selectOrders(state).length

export const selectLatestOrder = (state) =>
  selectOrders(state)[0] || null

export const selectOrderById = (state, orderId) =>
  selectOrders(state).find(
    (order) => order.id === orderId,
  ) || null
