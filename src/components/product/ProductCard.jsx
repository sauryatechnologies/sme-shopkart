
import { useDispatch, useSelector } from 'react-redux'
import { ArrowUpRight, Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

import { addToWishlist, removeFromWishlist } from '../../features/wishlist/wishlistSlice.js'
import { selectIsProductInWishlist } from '../../features/wishlist/wishlistSelectors.js'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function ProductCard({ product }) {
  const dispatch = useDispatch()

  const isInWishlist = useSelector(
    selectIsProductInWishlist(product.id),
  )

  const discountPercentage =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0

  const isOutOfStock = product.stock <= 0
  const productUrl = `/product/${product.slug}`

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
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-slate-50">
        <Link
          to={productUrl}
          aria-label={`View ${product.name}`}
          className="block"
        >
          <img
            src={product.thumbnail}
            alt={product.name}
            loading="lazy"
            className="aspect-square w-full object-contain p-5 transition duration-500 group-hover:scale-105"
          />
        </Link>

        {discountPercentage > 0 && (
          <span className="absolute left-3 top-3 rounded-lg bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
            {discountPercentage}% OFF
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          aria-label={
            isInWishlist
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isInWishlist}
          title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={handleWishlistToggle}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition ${
            isInWishlist
              ? 'text-rose-500'
              : 'text-slate-500 hover:bg-rose-50 hover:text-rose-500'
          }`}
        >
          <Heart
            size={18}
            fill={isInWishlist ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {product.brand}
        </p>

        <Link to={productUrl}>
          <h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-slate-800 transition hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
            {product.rating}
            <Star size={12} fill="currentColor" aria-hidden="true" />
          </span>

          <span className="text-xs text-slate-400">
            ({product.ratingCount})
          </span>
        </div>

        {/* Pricing */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-slate-900">
            {currencyFormatter.format(product.price)}
          </span>

          {discountPercentage > 0 && (
            <span className="text-xs text-slate-400 line-through">
              {currencyFormatter.format(product.mrp)}
            </span>
          )}
        </div>

        {/* Availability */}
        <p
          className={`mt-3 text-xs font-medium ${
            isOutOfStock ? 'text-rose-500' : 'text-emerald-600'
          }`}
        >
          {isOutOfStock ? 'Currently unavailable' : 'In stock'}
        </p>

        {/* View Details */}
        <Link
          to={productUrl}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
        >
          View Details
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

export default ProductCard
