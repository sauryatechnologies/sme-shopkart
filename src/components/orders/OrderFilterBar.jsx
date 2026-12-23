
import { ORDER_STATUS, ORDER_STATUS_LABELS } from '../../features/orders/orderConstants.js'

const filterOptions = [
  { value: 'ALL', label: 'All Orders' },
  ...Object.values(ORDER_STATUS).map((status) => ({
    value: status,
    label: ORDER_STATUS_LABELS[status],
  })),
]

function OrderFilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="mb-6 overflow-x-auto">
      <div className="flex min-w-max gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
        {filterOptions.map((option) => {
          const isActive = activeFilter === option.value

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onFilterChange(option.value)}
              aria-pressed={isActive}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OrderFilterBar
