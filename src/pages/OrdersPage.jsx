
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Package, ShoppingBag } from 'lucide-react'
import { useSelector } from 'react-redux'

import OrderCard from '../components/orders/OrderCard.jsx'
import OrderFilterBar from '../components/orders/OrderFilterBar.jsx'
import { selectOrders } from '../features/orders/ordersSelectors.js'

function OrdersPage() {
  const orders = useSelector(selectOrders)
  const [activeFilter, setActiveFilter] = useState('ALL')

  const filteredOrders =
    activeFilter === 'ALL'
      ? orders
      : orders.filter((order) => order.status === activeFilter)

  return (
    <div className="min-h-screen bg-slate-50/60">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to Shopping
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              My Orders
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Track and manage your recent purchases.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-blue-700">
            <Package size={19} />

            <span className="text-sm font-bold">
              {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
            </span>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
              <ShoppingBag size={36} className="text-blue-500" />
            </div>

            <h2 className="mt-6 text-xl font-bold text-slate-900">
              No Orders Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You haven't placed any orders yet. Explore our products
              and find something you love.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <OrderFilterBar
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            {filteredOrders.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm">
                <Package
                  size={38}
                  className="mx-auto text-slate-300"
                />

                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  No Matching Orders
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  There are no orders with this status.
                </p>

                <button
                  type="button"
                  onClick={() => setActiveFilter('ALL')}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  View All Orders
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredOrders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default OrdersPage
