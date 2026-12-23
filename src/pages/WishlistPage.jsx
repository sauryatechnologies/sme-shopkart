
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

import { addToCart } from '../features/cart/cartSlice.js'
import { removeFromWishlist } from '../features/wishlist/wishlistSlice.js'
import { selectWishlistItems } from '../features/wishlist/wishlistSelectors.js'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function WishlistPage() {
  const dispatch = useDispatch()
  const wishlistItems = useSelector(selectWishlistItems)

  function handleRemove(productId) {
    dispatch(removeFromWishlist(productId))
    toast.success('Removed from wishlist.')
  }

  function handleAddToCart(item) {
    if (item.stock <= 0) {
      toast.error('This product is currently out of stock.')
      return
    }

    dispatch(
      addToCart({
        product: {
          ...item,
          id: item.productId,
          isActive: true,
        },
        quantity: 1,
      }),
    )

    toast.success(`${item.name} added to cart!`)
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-rose-50">
          <Heart size={42} className="text-rose-500" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Your Wishlist is Empty
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
          Save products you love and find them here whenever you need them.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <ShoppingBag size={18} />
          Explore Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="mb-8">
          <Link
            to="/products"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Continue Shopping
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            My Wishlist
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {wishlistItems.length}{' '}
            {wishlistItems.length === 1 ? 'product' : 'products'} saved
          </p>
        </div>

        {/* Wishlist Products */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((item) => (
            <article
              key={item.productId}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Product Image */}
              <Link
                to={`/product/${item.slug}`}
                className="relative flex aspect-square items-center justify-center bg-slate-50 p-6"
              >
                {item.thumbnail ? (
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <ShoppingBag size={48} className="text-slate-300" />
                )}
              </Link>

              {/* Product Information */}
              <div className="p-5">
                {item.brand && (
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    {item.brand}
                  </p>
                )}

                <Link
                  to={`/product/${item.slug}`}
                  className="mt-2 block font-bold text-slate-900 transition hover:text-blue-600"
                >
                  {item.name}
                </Link>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-lg font-bold text-slate-900">
                    {currencyFormatter.format(item.price)}
                  </span>

                  {item.mrp > item.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {currencyFormatter.format(item.mrp)}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-2 text-xs font-semibold ${
                    item.stock > 0 ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </p>

                {/* Actions */}
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    disabled={item.stock <= 0}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-3 text-xs font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemove(item.productId)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="rounded-xl border border-slate-200 px-3 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WishlistPage
