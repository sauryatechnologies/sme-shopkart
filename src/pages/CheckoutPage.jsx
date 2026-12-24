
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Plus } from 'lucide-react'
import toast from 'react-hot-toast'

import AddressForm from '../components/checkout/AddressForm.jsx'
import AddressCard from '../components/checkout/AddressCard.jsx'
import PaymentMethodSelector from '../components/checkout/PaymentMethodSelector.jsx'
import OrderSummary from '../components/checkout/OrderSummary.jsx'

import {
  addAddress,
  updateAddress,
  removeAddress,
  selectAddress,
  setDefaultAddress,
} from '../features/addresses/addressesSlice.js'

import {
  selectAddresses,
  selectSelectedAddress,
} from '../features/addresses/addressesSelectors.js'

import { selectCurrentCustomer } from '../features/auth/authSelectors.js'
import { selectCartItems } from '../features/cart/cartSelectors.js'
import { clearCart } from '../features/cart/cartSlice.js'
import { createOrder } from '../features/orders/ordersSlice.js'

const DELIVERY_CHARGE = 0

function CheckoutPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const customer = useSelector(selectCurrentCustomer)
  const cartItems = useSelector(selectCartItems)
  const addresses = useSelector(selectAddresses)
  const selectedAddress = useSelector(selectSelectedAddress)

  const [showAddressForm, setShowAddressForm] = useState(false)
  const [editingAddressId, setEditingAddressId] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const editingAddress = addresses.find(
    (address) => address.id === editingAddressId,
  )

  function handleAddressSubmit(addressData) {
    if (editingAddressId) {
      dispatch(
        updateAddress({
          customerId: customer.id,
          id: editingAddressId,
          updates: addressData,
        }),
      )

      toast.success('Address updated successfully.')
    } else {
      dispatch(
        addAddress({
          ...addressData,
          customerId: customer.id,
        }),
      )

      toast.success('Address added successfully.')
    }

    setShowAddressForm(false)
    setEditingAddressId(null)
  }

  function handleEditAddress(address) {
    setEditingAddressId(address.id)
    setShowAddressForm(true)
  }

  function handleCancelAddressForm() {
    setShowAddressForm(false)
    setEditingAddressId(null)
  }

  function handleRemoveAddress(addressId) {
    dispatch(
      removeAddress({
        customerId: customer.id,
        id: addressId,
      }),
    )

    toast.success('Address removed successfully.')
  }

  function handlePlaceOrder() {
    if (!customer?.id) {
      toast.error('Please log in to place your order.')
      navigate('/login')
      return
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty.')
      return
    }

    if (!selectedAddress) {
      toast.error('Please select a delivery address.')
      return
    }

    if (!paymentMethod) {
      toast.error('Please select a payment method.')
      return
    }

    setIsSubmitting(true)

    const subtotal = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    )

    const totalMrp = cartItems.reduce(
      (total, item) => total + item.mrp * item.quantity,
      0,
    )

    const totalSavings = Math.max(0, totalMrp - subtotal)
    const totalAmount = subtotal + DELIVERY_CHARGE

    const orderData = {
      customerId: customer.id,
      items: cartItems.map((item) => ({ ...item })),
      address: { ...selectedAddress },
      paymentMethod,
      subtotal,
      totalMrp,
      totalSavings,
      deliveryCharge: DELIVERY_CHARGE,
      totalAmount,
    }

    const createdOrder = dispatch(createOrder(orderData)).payload

    dispatch(clearCart())

    toast.success('Your order has been placed!')

    navigate(`/order-confirmation/${createdOrder.id}`)

    setIsSubmitting(false)
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
          <MapPin size={40} className="text-blue-500" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">
          Your Cart is Empty
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
          Add some products to your cart before proceeding to checkout.
        </p>

        <Link
          to="/products"
          className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Explore Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/cart"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review your delivery details and complete your order.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Delivery Address
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Select where you want your order delivered.
                  </p>
                </div>

                {!showAddressForm && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAddressId(null)
                      setShowAddressForm(true)
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                  >
                    <Plus size={17} />
                    Add Address
                  </button>
                )}
              </div>

              {showAddressForm ? (
                <AddressForm
                  initialData={editingAddress}
                  onSubmit={handleAddressSubmit}
                  onCancel={handleCancelAddressForm}
                  submitLabel={
                    editingAddressId ? 'Update Address' : 'Save Address'
                  }
                />
              ) : addresses.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 px-5 py-10 text-center">
                  <MapPin
                    size={32}
                    className="mx-auto text-slate-400"
                  />

                  <h3 className="mt-3 font-semibold text-slate-800">
                    No delivery address found
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Add an address to continue with checkout.
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowAddressForm(true)}
                    className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Add Delivery Address
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {addresses.map((address) => (
                    <AddressCard
                      key={address.id}
                      address={address}
                      isSelected={selectedAddress?.id === address.id}
                      onSelect={() =>
                        dispatch(
                          selectAddress({
                            customerId: customer.id,
                            id: address.id,
                          }),
                        )
                      }
                      onEdit={() => handleEditAddress(address)}
                      onRemove={() =>
                        handleRemoveAddress(address.id)
                      }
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
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Payment Method
              </h2>

              <p className="mb-5 mt-1 text-xs text-slate-500">
                Choose how you would like to pay.
              </p>

              <PaymentMethodSelector
                value={paymentMethod}
                onChange={setPaymentMethod}
              />

              {paymentMethod === 'UPI' && (
                <p className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-700">
                  This is a simulated UPI payment option for the demo.
                  No actual payment or transaction will take place.
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Order Items
              </h2>

              <div className="mt-5 divide-y divide-slate-100">
                {cartItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="h-20 w-20 rounded-xl bg-slate-50 object-contain p-2"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-slate-800">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {item.brand}
                      </p>

                      <p className="mt-2 text-xs text-slate-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-slate-900">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:sticky lg:top-28">
            <OrderSummary
              items={cartItems}
              deliveryCharge={DELIVERY_CHARGE}
              onPlaceOrder={handlePlaceOrder}
              isSubmitting={isSubmitting}
              submitLabel="Place Order"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
