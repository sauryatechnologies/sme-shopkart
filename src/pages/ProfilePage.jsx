
import { useState } from 'react'
import { ArrowLeft, Save, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

import useAuth from '../features/auth/useAuth.js'

function ProfilePage() {
  const { customer, updateProfile } = useAuth()

  const [formData, setFormData] = useState({
    name: customer?.name || '',
    phone: customer?.phone || '',
  })

  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }))

    setSuccessMessage('')
    setSubmitError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Enter your name (at least 3 characters).'
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setSuccessMessage('')
    setSubmitError('')

    try {
      updateProfile({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
      })

      setSuccessMessage('Your profile has been updated successfully.')
    } catch (error) {
      setSubmitError(error.message || 'Unable to update your profile.')
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100'

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/account"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Account
        </Link>

        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <UserRound size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                My Profile
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                View and update your personal information.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={3}
                autoComplete="name"
                className={inputClass}
              />

              {errors.name && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={customer?.email || ''}
                readOnly
                className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-500`}
              />

              <p className="mt-1 text-xs text-slate-400">
                Email address cannot be changed.
              </p>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="text-sm font-semibold text-slate-700"
              >
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                maxLength={10}
                autoComplete="tel"
                className={inputClass}
              />

              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.phone}
                </p>
              )}
            </div>

            {successMessage && (
              <p
                role="status"
                className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700"
              >
                {successMessage}
              </p>
            )}

            {submitError && (
              <p
                role="alert"
                className="rounded-xl bg-rose-50 p-3 text-sm text-rose-600"
              >
                {submitError}
              </p>
            )}

            <div className="flex justify-end border-t border-slate-100 pt-5">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ProfilePage
