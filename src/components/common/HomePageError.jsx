
import { AlertCircle, RefreshCw } from 'lucide-react'

function HomePageError({ message, onRetry }) {
  return (
    <section className="flex min-h-[45vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-rose-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertCircle size={27} aria-hidden="true" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Something went wrong
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          {message || 'We could not load the homepage data. Please try again.'}
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <RefreshCw size={16} aria-hidden="true" />
          Try Again
        </button>
      </div>
    </section>
  )
}

export default HomePageError
