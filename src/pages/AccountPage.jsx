
import {
  ArrowRight,
  MapPin,
  Package,
  UserRound,
  Heart,
  LogOut,
  ShoppingBag,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

import useAuth from '../features/auth/useAuth.js'

function AccountPage() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const customer = useSelector((state) => state.auth.customer)

  const accountLinks = [
    {
      title: 'My Profile',
      description: 'Manage your personal information.',
      path: '/profile',
      icon: UserRound,
    },
    {
      title: 'My Addresses',
      description: 'Manage your delivery addresses.',
      path: '/addresses',
      icon: MapPin,
    },
    {
      title: 'My Orders',
      description: 'Track and view your orders.',
      path: '/orders',
      icon: Package,
    },
    {
      title: 'My Wishlist',
      description: 'View your saved products.',
      path: '/wishlist',
      icon: Heart,
    },
  ]

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-600">
            MY ACCOUNT
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Welcome, {customer?.name || 'Customer'}!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your account and shopping activities.
          </p>
        </div>

        <div className="mb-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <UserRound size={30} />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold text-slate-900">
                {customer?.name}
              </h2>

              <p className="mt-1 break-all text-sm text-slate-500">
                {customer?.email}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {customer?.phone}
              </p>
            </div>

            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              Edit Profile
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          {accountLinks.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.path}
                to={item.path}
                className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.description}
                  </p>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </Link>
            )
          })}
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ShoppingBag size={21} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Continue Shopping
              </h3>

              <p className="text-sm text-slate-500">
                Discover more products in our store.
              </p>
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            Explore Products
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-100 px-5 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </div>
    </section>
  )
}

export default AccountPage
