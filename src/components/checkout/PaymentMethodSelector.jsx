
import { Banknote, CheckCircle2, Smartphone } from 'lucide-react'

const paymentMethods = [
  {
    id: 'COD',
    title: 'Cash on Delivery',
    description: 'Pay when your order arrives.',
    icon: Banknote,
  },
  {
    id: 'UPI',
    title: 'UPI Payment',
    description: 'Continue with a simulated UPI payment.',
    icon: Smartphone,
  },
]

function PaymentMethodSelector({
  value,
  onChange,
}) {
  return (
    <div className="space-y-3">
      {paymentMethods.map((method) => {
        const Icon = method.icon
        const isSelected = value === method.id

        return (
          <button
            key={method.id}
            type="button"
            onClick={() => onChange(method.id)}
            aria-pressed={isSelected}
            className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
              isSelected
                ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-100'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                isSelected
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              <Icon size={23} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-slate-900">
                {method.title}
              </span>

              <span className="mt-1 block text-xs leading-5 text-slate-500">
                {method.description}
              </span>
            </span>

            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                isSelected
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-300'
              }`}
            >
              {isSelected && <CheckCircle2 size={15} />}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default PaymentMethodSelector
