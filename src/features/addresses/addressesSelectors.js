
export const selectAddresses = (state) => state.addresses.items

export const selectSelectedAddressId = (state) =>
  state.addresses.selectedAddressId

export const selectSelectedAddress = (state) => {
  const addresses = selectAddresses(state)
  const selectedAddressId = selectSelectedAddressId(state)

  return (
    addresses.find((address) => address.id === selectedAddressId) ||
    addresses.find((address) => address.isDefault) ||
    null
  )
}

export const selectDefaultAddress = (state) =>
  selectAddresses(state).find((address) => address.isDefault) || null

export const selectAddressCount = (state) =>
  selectAddresses(state).length
