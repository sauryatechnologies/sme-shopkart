
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function OrderSummary({
  items = [],
  deliveryCharge = 0,
  onPlaceOrder,
  isSubmitting = false,
  submitLabel = 'Place Order',
  showButton = true,
}) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const totalMrp = items.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0,
  )

  const totalSavings = Math.max(0, totalMrp - subtotal)
  const totalAmount = subtotal + deliveryCharge

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">
        Order Summary
      </h2>

      <p className="mt-1 text-xs text-slate-500">
        {items.length} {items.length === 1 ? 'product' : 'products'} in your order
      </p>

      <div className="mt-6 space-y-4 border-b border-slate-100 pb-5">
        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Total MRP</span>
          <span className="font-medium text-slate-800">
            {currencyFormatter.format(totalMrp)}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Product Discount</span>
          <span className="font-semibold text-emerald-600">
            -{currencyFormatter.format(totalSavings)}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Subtotal</span>
          <span className="font-medium text-slate-800">
            {currencyFormatter.format(subtotal)}
          </span>
        </div>

        <div className="flex justify-between gap-4 text-sm">
          <span className="text-slate-500">Delivery Charges</span>
          <span className="font-medium text-slate-800">
            {deliveryCharge === 0
              ? 'FREE'
              : currencyFormatter.format(deliveryCharge)}
          </span>
        </div>
      </div>

      {totalSavings > 0 && (
        <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3">
          <p className="text-xs font-semibold text-emerald-700">
            You save {currencyFormatter.format(totalSavings)} on this order!
          </p>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="font-bold text-slate-900">
          Total Amount
        </span>

        <span className="text-xl font-extrabold text-slate-900">
          {currencyFormatter.format(totalAmount)}
        </span>
      </div>

      {showButton && (
        <button
          type="button"
          onClick={onPlaceOrder}
          disabled={isSubmitting || items.length === 0}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          {isSubmitting ? 'Processing...' : submitLabel}
        </button>
      )}

      <p className="mt-4 text-center text-xs leading-5 text-slate-400">
        Secure demo checkout. No real payment will be collected.
      </p>
    </section>
  )
}

export default OrderSummary
