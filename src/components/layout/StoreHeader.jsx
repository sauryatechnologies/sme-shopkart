
import {
  Heart,
  Package,
  Search,
  ShoppingCart,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { selectCartItemCount } from '../../features/cart/cartSelectors.js'
import { selectWishlistItemCount } from '../../features/wishlist/wishlistSelectors.js'

function StoreHeader() {
  const cartCount = useSelector(selectCartItemCount)
  const wishlistCount = useSelector(selectWishlistItemCount)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="shrink-0 text-2xl font-extrabold tracking-tight text-slate-900"
          aria-label="SME ShopKart home"
        >
          <span className="text-blue-600">SME</span>
          <span> ShopKart</span>
        </Link>

        {/* Search */}
        <div className="hidden flex-1 md:block">
          <div className="relative mx-auto max-w-2xl">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />

            <input
              type="search"
              placeholder="Search for products, brands and more..."
              aria-label="Search products"
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Account actions */}
        <nav
          className="ml-auto flex shrink-0 items-center gap-4 sm:gap-6"
          aria-label="Account navigation"
        >
          {/* Account */}
          <Link
            to="/login"
            className="hidden items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600 sm:flex"
          >
            <UserRound size={20} aria-hidden="true" />
            <span>Account</span>
          </Link>

          {/* My Orders */}
          <Link
            to="/orders"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
            aria-label="My Orders"
          >
            <Package size={21} aria-hidden="true" />
            <span className="hidden lg:inline">Orders</span>
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
            aria-label={`Wishlist, ${wishlistCount} saved products`}
          >
            <span className="relative">
              <Heart size={21} aria-hidden="true" />

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </span>

            <span className="hidden lg:inline">Wishlist</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <span className="relative">
              <ShoppingCart size={21} aria-hidden="true" />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </span>

            <span className="hidden lg:inline">Cart</span>
          </Link>
        </nav>
      </div>

      {/* Mobile search */}
      <div className="border-t border-slate-100 px-4 py-3 md:hidden">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />

          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>
    </header>
  )
}

export default StoreHeader
