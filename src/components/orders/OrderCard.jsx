
import { ArrowRight, Package } from 'lucide-react'
import { Link } from 'react-router-dom'

import OrderStatusBadge from './OrderStatusBadge.jsx'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function OrderCard({ order }) {
  const orderDate = new Date(order.createdAt).toLocaleDateString(
    'en-IN',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    },
  )

  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Order ID
            </p>

            <p className="mt-1 text-sm font-bold text-slate-800">
              {order.id}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Order Date
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-700">
              {orderDate}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Total Amount
            </p>

            <p className="mt-1 text-sm font-bold text-slate-900">
              {currencyFormatter.format(order.totalAmount)}
            </p>
          </div>
        </div>

        <OrderStatusBadge status={order.status} />
      </div>

      <div className="p-5 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Package size={21} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </p>

              <p className="mt-1 truncate text-xs text-slate-500">
                {order.items.map((item) => item.name).join(', ')}
              </p>
            </div>
          </div>

          <Link
            to={`/orders/${order.id}`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-600 transition hover:bg-blue-100"
          >
            View Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default OrderCard
