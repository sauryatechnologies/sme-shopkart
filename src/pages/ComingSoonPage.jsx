
import { ArrowLeft, Clock3 } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

function ComingSoonPage() {
  const location = useLocation()

  const pageName = location.pathname
    .split('/')
    .filter(Boolean)
    .pop()
    ?.replaceAll('-', ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase()) || 'This Page'

  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Clock3 size={30} aria-hidden="true" />
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-blue-600">
          SME ShopKart
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          {pageName}
        </h1>

        <p className="mt-4 text-sm leading-7 text-slate-500">
          We're working on this section to bring you a better shopping
          experience. This feature will be available in an upcoming update.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default ComingSoonPage
