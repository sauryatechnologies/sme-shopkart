
import {
  Check,
  Circle,
  PackageCheck,
  Truck,
  XCircle,
} from 'lucide-react'

import {
  ORDER_STATUS,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_STEPS,
} from '../../features/orders/orderConstants.js'

const statusIcons = {
  [ORDER_STATUS.PLACED]: Circle,
  [ORDER_STATUS.CONFIRMED]: Check,
  [ORDER_STATUS.SHIPPED]: PackageCheck,
  [ORDER_STATUS.OUT_FOR_DELIVERY]: Truck,
  [ORDER_STATUS.DELIVERED]: PackageCheck,
}

function OrderTimeline({ status }) {
  const currentIndex = ORDER_STATUS_STEPS.indexOf(status)
  const isCancelled = status === ORDER_STATUS.CANCELLED

  if (isCancelled) {
    return (
      <div className="rounded-2xl border border-rose-100 bg-rose-50 p-5">
        <div className="flex items-center gap-3">
          <XCircle size={24} className="shrink-0 text-rose-600" />

          <div>
            <h3 className="font-bold text-rose-800">
              Order Cancelled
            </h3>

            <p className="mt-1 text-xs leading-5 text-rose-600">
              This order has been cancelled and will not proceed to delivery.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {ORDER_STATUS_STEPS.map((step, index) => {
        const Icon = statusIcons[step]
        const isCompleted = currentIndex >= index
        const isCurrent = currentIndex === index

        return (
          <div key={step} className="relative flex gap-4">
            {index !== ORDER_STATUS_STEPS.length - 1 && (
              <span
                className={`absolute left-[15px] top-9 h-[calc(100%+4px)] w-0.5 ${
                  currentIndex > index
                    ? 'bg-emerald-500'
                    : 'bg-slate-200'
                }`}
              />
            )}

            <div
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                isCompleted
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              <Icon size={16} />
            </div>

            <div className="min-w-0 flex-1 pb-4">
              <p
                className={`text-sm font-bold ${
                  isCompleted
                    ? 'text-slate-900'
                    : 'text-slate-400'
                }`}
              >
                {ORDER_STATUS_LABELS[step]}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {isCurrent
                  ? 'Current order status'
                  : isCompleted
                    ? 'Completed'
                    : 'Pending'}
              </p>
            </div>

            {isCurrent && (
              <span className="h-fit rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                CURRENT
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default OrderTimeline
