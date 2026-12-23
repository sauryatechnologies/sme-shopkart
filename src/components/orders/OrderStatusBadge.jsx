
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_STYLES,
} from '../../features/orders/orderConstants.js'

function OrderStatusBadge({ status }) {
  const label = ORDER_STATUS_LABELS[status] || status || 'Unknown'

  const styles =
    ORDER_STATUS_STYLES[status] || 'bg-slate-100 text-slate-600'

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold ${styles}`}
    >
      {label}
    </span>
  )
}

export default OrderStatusBadge
