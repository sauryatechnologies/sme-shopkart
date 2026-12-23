
import { useDispatch, useSelector } from 'react-redux'
import { Heart, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'

import { addToCart } from '../../features/cart/cartSlice.js'
import { addToWishlist, removeFromWishlist } from '../../features/wishlist/wishlistSlice.js'
import { selectIsProductInWishlist } from '../../features/wishlist/wishlistSelectors.js'

function ProductPurchaseActions({ product, quantity = 1 }) {
  const dispatch = useDispatch()

  const isInWishlist = useSelector(
    selectIsProductInWishlist(product.id),
  )

  const isInStock = product.stock > 0

  function handleAddToCart() {
    if (!isInStock) {
      toast.error('This product is currently out of stock.')
      return
    }

    dispatch(addToCart({ product, quantity }))
    toast.success(`${product.name} added to cart!`)
  }

  function handleWishlistToggle() {
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id))
      toast.success('Removed from wishlist.')
      return
    }

    dispatch(addToWishlist(product))
    toast.success('Added to wishlist!')
  }

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!isInStock}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
      >
        <ShoppingBag size={19} />
        Add to Cart
      </button>

      <button
        type="button"
        onClick={handleWishlistToggle}
        aria-label={
          isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'
        }
        aria-pressed={isInWishlist}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-4 text-sm font-bold transition ${
          isInWishlist
            ? 'border-rose-200 bg-rose-50 text-rose-600'
            : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600'
        }`}
      >
        <Heart
          size={19}
          fill={isInWishlist ? 'currentColor' : 'none'}
        />
        {isInWishlist ? 'Wishlisted' : 'Wishlist'}
      </button>
    </div>
  )
}

export default ProductPurchaseActions
