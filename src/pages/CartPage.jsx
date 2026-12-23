
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import {
  removeFromCart,
  updateCartQuantity,
} from '../features/cart/cartSlice.js'
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotalSavings,
} from '../features/cart/cartSelectors.js'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function CartPage() {
  const dispatch = useDispatch()

  const cartItems = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)
  const totalSavings = useSelector(selectCartTotalSavings)

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  function handleQuantityChange(productId, quantity) {
    dispatch(updateCartQuantity({ productId, quantity }))
  }

  function handleRemove(productId) {
    dispatch(removeFromCart(productId))
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
          <ShoppingBag size={42} className="text-blue-600" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Your Cart is Empty
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
          Looks like you haven't added anything to your cart yet.
          Explore our products and find something you love.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <ShoppingBag size={18} />
          Start Shopping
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
            Shopping Cart
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.productId}
                className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
              >
                {/* Product Image */}
                <Link
                  to={`/product/${item.slug}`}
                  className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3 sm:w-28"
                >
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <ShoppingBag className="text-slate-300" size={32} />
                  )}
                </Link>

                {/* Product Information */}
                <div className="min-w-0 flex-1">
                  {item.brand && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      {item.brand}
                    </p>
                  )}

                  <Link
                    to={`/product/${item.slug}`}
                    className="mt-1 block font-bold text-slate-900 transition hover:text-blue-600"
                  >
                    {item.name}
                  </Link>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900">
                      {currencyFormatter.format(item.price)}
                    </span>

                    {item.mrp > item.price && (
                      <span className="text-sm text-slate-400 line-through">
                        {currencyFormatter.format(item.mrp)}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {item.stock > 0
                      ? `${item.stock} available`
                      : 'Currently unavailable'}
                  </p>
                </div>

                {/* Quantity and Remove */}
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="inline-flex items-center rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(
                          item.productId,
                          item.quantity - 1,
                        )
                      }
                      disabled={item.quantity <= 1}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="p-2 text-slate-600 transition hover:text-blue-600 disabled:opacity-40"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="min-w-9 text-center text-sm font-bold">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(
                          item.productId,
                          item.quantity + 1,
                        )
                      }
                      disabled={item.quantity >= item.stock}
                      aria-label={`Increase ${item.name} quantity`}
                      className="p-2 text-slate-600 transition hover:text-blue-600 disabled:opacity-40"
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-slate-900">
                      {currencyFormatter.format(
                        item.price * item.quantity,
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleRemove(item.productId)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between gap-3 text-slate-600">
                <span>Items ({totalItems})</span>
                <span>{currencyFormatter.format(subtotal)}</span>
              </div>

              <div className="flex justify-between gap-3 text-emerald-700">
                <span>Discount savings</span>
                <span>-{currencyFormatter.format(totalSavings)}</span>
              </div>

              <div className="flex justify-between gap-3 text-slate-600">
                <span>Delivery</span>
                <span className="font-semibold text-emerald-700">
                  Calculated at checkout
                </span>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="flex justify-between gap-3 text-base font-bold text-slate-900">
                  <span>Subtotal</span>
                  <span>{currencyFormatter.format(subtotal)}</span>
                </div>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-7 flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Proceed to Checkout
            </Link>

            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Final delivery charges and order total will be calculated at checkout.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default CartPage
