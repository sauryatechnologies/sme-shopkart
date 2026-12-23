
export const selectCartItems = (state) => state.cart.items

export const selectCartItemCount = (state) =>
  selectCartItems(state).reduce(
    (total, item) => total + item.quantity,
    0,
  )

export const selectCartSubtotal = (state) =>
  selectCartItems(state).reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

export const selectCartTotalSavings = (state) =>
  selectCartItems(state).reduce(
    (total, item) =>
      total + Math.max(0, item.mrp - item.price) * item.quantity,
    0,
  )

export const selectIsProductInCart = (productId) => (state) =>
  selectCartItems(state).some(
    (item) => item.productId === productId,
  )
