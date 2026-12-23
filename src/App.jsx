
import { ArrowRight, BadgePercent, Headphones, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

const shoppingBenefits = [
  {
    icon: Truck,
    title: 'Convenient Delivery',
    description: 'Shopping made simple',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Shopping',
    description: 'A safer shopping experience',
  },
  {
    icon: BadgePercent,
    title: 'Great Deals',
    description: 'More value on every order',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Here when you need us',
  },
]

function App() {
  return (
    <>
      {/* Hero section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-700">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto grid min-h-[520px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100 backdrop-blur-md">
              Your everyday shopping destination
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Everything you need,
              <span className="mt-2 block text-blue-200">
                all in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
              Discover groceries, electronics, fashion, home essentials and
              more. Enjoy a convenient shopping experience with SME ShopKart.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="btn inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Start Shopping
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/category/groceries"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Groceries
              </Link>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-white/10 blur-2xl sm:h-96 sm:w-96" />

            <div className="relative w-full rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="rounded-3xl bg-white p-6 shadow-xl sm:p-8">
                <span className="text-sm font-semibold text-blue-600">
                  SME ShopKart
                </span>

                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                  Your world of shopping.
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  From daily essentials to the latest trends, find what you
                  need in one place.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-blue-50 p-4">
                    <span className="text-3xl" aria-hidden="true">🥑</span>
                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      Groceries
                    </p>
                  </div>

                  <div className="rounded-2xl bg-violet-50 p-4">
                    <span className="text-3xl" aria-hidden="true">📱</span>
                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      Electronics
                    </p>
                  </div>

                  <div className="rounded-2xl bg-amber-50 p-4">
                    <span className="text-3xl" aria-hidden="true">👕</span>
                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      Fashion
                    </p>
                  </div>

                  <div className="rounded-2xl bg-rose-50 p-4">
                    <span className="text-3xl" aria-hidden="true">🏠</span>
                    <p className="mt-2 text-sm font-semibold text-slate-800">
                      Home
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shopping benefits */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {shoppingBenefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={23} aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shopping introduction */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Welcome to SME ShopKart
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              One destination. Endless choices.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore a growing collection of products across everyday
              shopping categories, all through one convenient platform.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Browse all products
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}

export default App
