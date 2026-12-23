
import { Link, useParams } from 'react-router-dom'
import {
  CheckCircle2,
  Package,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { useSelector } from 'react-redux'

import { selectOrderById } from '../features/orders/ordersSelectors.js'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function OrderConfirmationPage() {
  const { orderId } = useParams()

  const order = useSelector((state) =>
    selectOrderById(state, orderId),
  )

  if (!order) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
        <Package size={48} className="text-slate-300" />

        <h1 className="mt-5 text-2xl font-bold text-slate-900">
          Order Not Found
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          We couldn't find this order in your demo account.
        </p>

        <Link
          to="/products"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  const orderDate = new Date(order.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <div className="min-h-screen bg-slate-50/60 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-3xl">
        {/* Success Header */}
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2
              size={48}
              className="text-emerald-500"
              strokeWidth={1.8}
            />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
            Order Placed Successfully!
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500">
            Thank you for shopping with SME ShopKart. Your order has been
            successfully placed in this demo store.
          </p>
        </div>

        {/* Order Details */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Order ID
              </p>

              <p className="mt-1 font-bold text-slate-900">
                {order.id}
              </p>
            </div>

            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              {order.status}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 border-b border-slate-100 py-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Order Date</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {orderDate}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Payment Method</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {order.paymentMethod === 'COD'
                  ? 'Cash on Delivery'
                  : 'UPI (Simulated)'}
              </p>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="border-b border-slate-100 py-5">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-blue-600" />

              <h2 className="font-bold text-slate-900">
                Delivery Address
              </h2>
            </div>

            <div className="mt-3 text-sm leading-6 text-slate-600">
              <p className="font-semibold text-slate-800">
                {order.address.fullName}
              </p>

              <p>
                {order.address.houseNo}, {order.address.street}
                {order.address.landmark &&
                  `, ${order.address.landmark}`}
              </p>

              <p>
                {order.address.city}, {order.address.state} -{' '}
                {order.address.pincode}
              </p>

              <p>Mobile: {order.address.phone}</p>
            </div>
          </div>

          {/* Ordered Products */}
          <div className="border-b border-slate-100 py-5">
            <h2 className="font-bold text-slate-900">
              Ordered Products
            </h2>

            <div className="mt-4 divide-y divide-slate-100">
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl bg-slate-50 object-contain p-2"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-bold text-slate-900">
                    {currencyFormatter.format(
                      item.price * item.quantity,
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Price Details */}
          <div className="space-y-3 py-5">
            <h2 className="mb-4 font-bold text-slate-900">
              Payment Summary
            </h2>

            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Total MRP</span>
              <span className="font-medium text-slate-800">
                {currencyFormatter.format(order.totalMrp)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Discount</span>
              <span className="font-semibold text-emerald-600">
                -{currencyFormatter.format(order.totalSavings)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Delivery Charges</span>
              <span className="font-medium text-slate-800">
                {order.deliveryCharge === 0
                  ? 'FREE'
                  : currencyFormatter.format(order.deliveryCharge)}
              </span>
            </div>

            <div className="flex justify-between border-t border-slate-100 pt-4">
              <span className="font-bold text-slate-900">
                Total Paid / Payable
              </span>

              <span className="text-xl font-extrabold text-slate-900">
                {currencyFormatter.format(order.totalAmount)}
              </span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
          >
            <ShoppingBag size={17} />
            Continue Shopping
          </Link>

          <Link
            to="/orders"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            View My Orders
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          This is a demonstration order. No actual payment or shipment
          has been initiated.
        </p>
      </div>
    </div>
  )
}

export default OrderConfirmationPage
