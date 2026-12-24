
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'
import { XCircle } from 'lucide-react'

import { cancelOrder } from '../../features/orders/ordersSlice.js'
import { ORDER_STATUS } from '../../features/orders/orderConstants.js'
import { selectCurrentCustomer } from '../../features/auth/authSelectors.js'

function OrderActions({ order }) {
  const dispatch = useDispatch()
  const customer = useSelector(selectCurrentCustomer)

  const canCancel = [
    ORDER_STATUS.PLACED,
    ORDER_STATUS.CONFIRMED,
  ].includes(order.status)

  function handleCancelOrder() {
    if (!customer?.id) {
      toast.error('Please log in to cancel this order.')
      return
    }

    const confirmed = window.confirm(
      'Are you sure you want to cancel this order?',
    )

    if (!confirmed) return

    dispatch(
      cancelOrder({
        customerId: customer.id,
        orderId: order.id,
      }),
    )

    toast.success('Order cancelled successfully.')
  }

  if (!canCancel) return null

  return (
    <section className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="font-bold text-slate-900">
        Order Actions
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        You can cancel this order while it is placed or confirmed.
        Cancellation is unavailable once the order has shipped.
      </p>

      <button
        type="button"
        onClick={handleCancelOrder}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-bold text-rose-600 transition hover:bg-rose-100"
      >
        <XCircle size={17} />
        Cancel Order
      </button>
    </section>
  )
}

export default OrderActions
