
import { createSelector } from '@reduxjs/toolkit'

const selectAddressItems = (state) =>
  state.addresses.items || []

const selectCurrentCustomerId = (state) =>
  state.auth.customer?.id

export const selectAddresses = createSelector(
  [selectAddressItems, selectCurrentCustomerId],
  (items, customerId) => {
    if (!customerId) return []

    return items.filter(
      (address) => address.customerId === customerId,
    )
  },
)

export const selectSelectedAddressId = (state) => {
  const customerId = selectCurrentCustomerId(state)

  if (!customerId) return null

  return state.addresses.selectedAddressIds?.[customerId] || null
}

export const selectSelectedAddress = createSelector(
  [selectAddresses, selectSelectedAddressId],
  (addresses, selectedAddressId) =>
    addresses.find(
      (address) => address.id === selectedAddressId,
    ) ||
    addresses.find((address) => address.isDefault) ||
    null,
)

export const selectDefaultAddress = createSelector(
  [selectAddresses],
  (addresses) => addresses.find((address) => address.isDefault) || null,
)

export const selectAddressCount = createSelector(
  [selectAddresses],
  (addresses) => addresses.length,
)
