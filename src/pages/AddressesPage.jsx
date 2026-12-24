
import { useState } from 'react'
import { ArrowLeft, Plus, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import AddressForm from '../components/checkout/AddressForm.jsx'
import AddressCard from '../components/checkout/AddressCard.jsx'

import {
  addAddress,
  updateAddress,
  removeAddress,
  selectAddress,
  setDefaultAddress,
} from '../features/addresses/addressesSlice.js'

import { selectAddresses, selectSelectedAddressId } from '../features/addresses/addressesSelectors.js'
import { selectCurrentCustomer } from '../features/auth/authSelectors.js'

function AddressesPage() {
  const dispatch = useDispatch()

  const customer = useSelector(selectCurrentCustomer)
  const addresses = useSelector(selectAddresses)
  const selectedAddressId = useSelector(selectSelectedAddressId)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)

  function handleAddAddress(formData) {
    dispatch(
      addAddress({
        ...formData,
        customerId: customer.id,
      }),
    )
    setIsFormOpen(false)
  }

  function handleUpdateAddress(formData) {
    dispatch(
      updateAddress({
        customerId: customer.id,
        id: editingAddress.id,
        updates: formData,
      }),
    )

    setEditingAddress(null)
    setIsFormOpen(false)
  }

  function handleEdit(address) {
    setEditingAddress(address)
    setIsFormOpen(true)
  }

  function handleCancel() {
    setEditingAddress(null)
    setIsFormOpen(false)
  }

  function handleRemove(id) {
    const confirmed = window.confirm(
      'Are you sure you want to remove this address?',
    )

    if (confirmed) {
      dispatch(removeAddress({ customerId: customer.id, id }))
    }
  }

  function handleSubmit(formData) {
    if (editingAddress) {
      handleUpdateAddress(formData)
    } else {
      handleAddAddress(formData)
    }
  }

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/account"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Account
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              DELIVERY DETAILS
            </p>

            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              My Addresses
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your saved delivery addresses.
            </p>
          </div>

          {!isFormOpen && (
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Add New Address
            </button>
          )}
        </div>

        {isFormOpen && (
          <div className="mb-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              {editingAddress ? 'Edit Address' : 'Add New Address'}
            </h2>

            <AddressForm
              key={editingAddress?.id || 'new-address'}
              initialData={editingAddress || undefined}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              submitLabel={
                editingAddress ? 'Update Address' : 'Save Address'
              }
            />
          </div>
        )}

        {addresses.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {addresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                isSelected={selectedAddressId === address.id}
                onSelect={() =>
                  dispatch(
                    selectAddress({
                      customerId: customer.id,
                      id: address.id,
                    }),
                  )
                }
                onEdit={() => handleEdit(address)}
                onRemove={() => handleRemove(address.id)}
                onSetDefault={() =>
                  dispatch(
                    setDefaultAddress({
                      customerId: customer.id,
                      id: address.id,
                    }),
                  )
                }
              />
            ))}
          </div>
        ) : (
          !isFormOpen && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <MapPin size={28} />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900">
                No addresses saved yet
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Add your delivery address to make checkout easier.
              </p>

              <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                <Plus size={17} />
                Add Your First Address
              </button>
            </div>
          )
        )}
      </div>
    </section>
  )
}

export default AddressesPage
