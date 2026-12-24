
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Eye, EyeOff, UserPlus } from 'lucide-react'

import useAuth from '../features/auth/useAuth.js'

const registerSchema = z.object({
  name: z.string().trim().min(3, 'Enter your full name.'),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.'),
  password: z
    .string()
    .min(8, 'Password must contain at least 8 characters.'),
  confirmPassword: z.string(),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  },
)

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
}

function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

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

    setSubmitError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const result = registerSchema.safeParse(formData)

    if (!result.success) {
      const fieldErrors = {}

      result.error.issues.forEach((issue) => {
        const field = issue.path[0]

        if (field) {
          fieldErrors[field] = issue.message
        }
      })

      setErrors(fieldErrors)
      return
    }

    setErrors({})
    setSubmitError('')
    setIsSubmitting(true)

    try {
      await register(result.data)
      navigate('/account', { replace: true })
    } catch (error) {
      setSubmitError(error.message || 'Registration failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100'

  function renderInput(name, label, placeholder, options = {}) {
    return (
      <div>
        <label
          htmlFor={name}
          className="text-sm font-semibold text-slate-700"
        >
          {label}
        </label>

        <input
          id={name}
          name={name}
          type={options.type || 'text'}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete={options.autoComplete}
          maxLength={options.maxLength}
          className={inputClass}
        />

        {errors[name] && (
          <p className="mt-1 text-xs font-medium text-rose-600">
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <UserPlus size={26} />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Join SME ShopKart for a better shopping experience.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {renderInput('name', 'Full Name', 'Enter your full name', {
            autoComplete: 'name',
          })}

          {renderInput('email', 'Email Address', 'you@example.com', {
            type: 'email',
            autoComplete: 'email',
          })}

          {renderInput('phone', 'Mobile Number', '10-digit mobile number', {
            type: 'tel',
            autoComplete: 'tel',
            maxLength: 10,
          })}

          <div>
            <label
              htmlFor="password"
              className="text-sm font-semibold text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {errors.password}
              </p>
            )}
          </div>

          {renderInput(
            'confirmPassword',
            'Confirm Password',
            'Re-enter your password',
            {
              type: 'password',
              autoComplete: 'new-password',
            },
          )}

          {errors.confirmPassword && (
            <p className="text-xs font-medium text-rose-600">
              {errors.confirmPassword}
            </p>
          )}

          {submitError && (
            <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-600">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-bold text-blue-600 hover:text-blue-700"
          >
            Sign In
          </Link>
        </p>
      </div>
    </section>
  )
}

export default RegisterPage
