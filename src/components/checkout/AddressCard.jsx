
import { Check, MapPin, Pencil, Trash2 } from 'lucide-react'

function AddressCard({
  address,
  isSelected = false,
  onSelect,
  onEdit,
  onRemove,
  onSetDefault,
}) {
  return (
    <article
      className={`rounded-2xl border p-5 transition ${
        isSelected
          ? 'border-blue-500 bg-blue-50/40 ring-2 ring-blue-100'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Select delivery address for ${address.fullName}`}
          aria-pressed={isSelected}
          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
            isSelected
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-300 bg-white'
          }`}
        >
          {isSelected && <Check size={12} strokeWidth={3} />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-slate-900">
              {address.fullName}
            </h3>

            <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">
              {address.type}
            </span>

            {address.isDefault && (
              <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                DEFAULT
              </span>
            )}
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            {address.houseNo}, {address.street}
            {address.landmark && `, ${address.landmark}`}
            <br />
            {address.city}, {address.state} - {address.pincode}
          </p>

          <p className="mt-2 text-sm font-medium text-slate-700">
            Mobile: {address.phone}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            {!address.isDefault && onSetDefault && (
              <button
                type="button"
                onClick={onSetDefault}
                className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Set as default
              </button>
            )}

            {onEdit && (
              <button
                type="button"
                onClick={onEdit}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-blue-600"
              >
                <Pencil size={13} />
                Edit
              </button>
            )}

            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500 transition hover:text-rose-700"
              >
                <Trash2 size={13} />
                Remove
              </button>
            )}
          </div>
        </div>

        <MapPin
          size={19}
          className="shrink-0 text-slate-400"
          aria-hidden="true"
        />
      </div>
    </article>
  )
}

export default AddressCard
