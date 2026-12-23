
export const selectWishlistItems = (state) => state.wishlist.items

export const selectWishlistItemCount = (state) =>
  selectWishlistItems(state).length

export const selectIsProductInWishlist = (productId) => (state) =>
  selectWishlistItems(state).some(
    (item) => item.productId === productId,
  )
