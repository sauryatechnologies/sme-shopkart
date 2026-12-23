
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Package, Receipt } from 'lucide-react'
import { useSelector } from 'react-redux'

import OrderStatusBadge from '../components/orders/OrderStatusBadge.jsx'
import OrderTimeline from '../components/orders/OrderTimeline.jsx'
import OrderActions from '../components/orders/OrderActions.jsx'
import { selectOrderById } from '../features/orders/ordersSelectors.js'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function OrderDetailsPage() {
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
          We couldn't find the requested order.
        </p>

        <Link
          to="/orders"
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Back to My Orders
        </Link>
      </div>
    )
  }

  const orderDate = new Date(order.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  return (
    <div className="min-h-screen bg-slate-50/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          to="/orders"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to My Orders
        </Link>

        {/* Page Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Order Details
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Order ID: {order.id}
            </p>
          </div>

          <OrderStatusBadge status={order.status} />
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Main Order Information */}
          <div className="space-y-6 lg:col-span-2">
            {/* Order Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-bold text-slate-900">
                Order Information
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-400">
                    Order Number
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {order.id}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Order Date
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {orderDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Total Items
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Payment Method
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {order.paymentMethod === 'COD'
                      ? 'Cash on Delivery'
                      : 'UPI (Simulated)'}
                  </p>
                </div>
              </div>
            </section>

            {/* Order Tracking */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="mb-6 font-bold text-slate-900">
                Order Tracking
              </h2>

              <OrderTimeline status={order.status} />
            </section>

            {/* Order Actions */}
            <OrderActions order={order} />

            {/* Ordered Products */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <Package size={19} className="text-blue-600" />

                <h2 className="font-bold text-slate-900">
                  Ordered Products
                </h2>
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl bg-slate-50 object-contain p-2"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.brand}
                      </p>

                      <p className="mt-2 text-xs text-slate-500">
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
            </section>

            {/* Delivery Address */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <MapPin size={19} className="text-blue-600" />

                <h2 className="font-bold text-slate-900">
                  Delivery Address
                </h2>
              </div>

              <div className="mt-4 text-sm leading-6 text-slate-600">
                <p className="font-bold text-slate-900">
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
            </section>
          </div>

          {/* Price Summary */}
          <aside className="lg:sticky lg:top-28">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <Receipt size={19} className="text-blue-600" />

                <h2 className="font-bold text-slate-900">
                  Price Summary
                </h2>
              </div>

              <div className="mt-6 space-y-4 border-b border-slate-100 pb-5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Total MRP</span>

                  <span className="font-medium text-slate-800">
                    {currencyFormatter.format(order.totalMrp)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Discount</span>

                  <span className="font-semibold text-emerald-600">
                    -{currencyFormatter.format(order.totalSavings)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">Subtotal</span>

                  <span className="font-medium text-slate-800">
                    {currencyFormatter.format(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Delivery Charges
                  </span>

                  <span className="font-medium text-slate-800">
                    {order.deliveryCharge === 0
                      ? 'FREE'
                      : currencyFormatter.format(order.deliveryCharge)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="font-bold text-slate-900">
                  Total Amount
                </span>

                <span className="text-xl font-extrabold text-slate-900">
                  {currencyFormatter.format(order.totalAmount)}
                </span>
              </div>

              <div className="mt-5 rounded-xl bg-blue-50 px-4 py-3">
                <p className="text-xs leading-5 text-blue-700">
                  {order.paymentMethod === 'COD'
                    ? 'Payment is due when your order is delivered.'
                    : 'This order uses simulated UPI payment. No real transaction was processed.'}
                </p>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailsPage
