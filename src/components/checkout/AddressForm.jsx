
import { useState } from 'react'
import { z } from 'zod'

const addressSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter your full name.'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number.'),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Enter a valid 6-digit PIN code.'),
  houseNo: z.string().trim().min(2, 'Enter your house or building details.'),
  street: z.string().trim().min(3, 'Enter your street or area.'),
  landmark: z.string().trim(),
  city: z.string().trim().min(2, 'Enter your city.'),
  state: z.string().trim().min(2, 'Enter your state.'),
  type: z.enum(['HOME', 'WORK', 'OTHER']),
})

const initialFormData = {
  fullName: '',
  phone: '',
  pincode: '',
  houseNo: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  type: 'HOME',
  isDefault: false,
}

function AddressForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = 'Save Address',
}) {
  const [formData, setFormData] = useState(() => ({
    ...initialFormData,
    ...initialData,
  }))

  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: type === 'checkbox' ? checked : value,
    }))

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const result = addressSchema.safeParse(formData)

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
    onSubmit({
      ...result.data,
      isDefault: formData.isDefault,
    })
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100'

  function renderInput(name, label, placeholder, options = {}) {
    return (
      <div className={options.className || ''}>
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
          maxLength={options.maxLength}
          autoComplete={options.autoComplete}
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {renderInput(
          'fullName',
          'Full Name',
          'Enter recipient name',
          { autoComplete: 'name' },
        )}

        {renderInput(
          'phone',
          'Mobile Number',
          '10-digit mobile number',
          {
            type: 'tel',
            maxLength: 10,
            autoComplete: 'tel',
          },
        )}

        {renderInput(
          'pincode',
          'PIN Code',
          '6-digit PIN code',
          { maxLength: 6, autoComplete: 'postal-code' },
        )}

        {renderInput(
          'houseNo',
          'House / Building',
          'Flat, house or building number',
          { autoComplete: 'address-line1' },
        )}

        {renderInput(
          'street',
          'Street / Area',
          'Street, locality or area',
          {
            className: 'sm:col-span-2',
            autoComplete: 'address-line2',
          },
        )}

        {renderInput(
          'landmark',
          'Landmark (Optional)',
          'Nearby landmark',
          { className: 'sm:col-span-2' },
        )}

        {renderInput('city', 'City', 'Enter city')}

        {renderInput('state', 'State', 'Enter state')}
      </div>

      <div>
        <label
          htmlFor="type"
          className="text-sm font-semibold text-slate-700"
        >
          Address Type
        </label>

        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="HOME">Home</option>
          <option value="WORK">Work</option>
          <option value="OTHER">Other</option>
        </select>
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">
        <input
          type="checkbox"
          name="isDefault"
          checked={formData.isDefault}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        Set as default delivery address
      </label>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export default AddressForm
