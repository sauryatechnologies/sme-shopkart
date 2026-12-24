
import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  selectedAddressIds: {},
}

const addressesSlice = createSlice({
  name: 'addresses',
  initialState,

  reducers: {
    addAddress: {
      reducer: (state, action) => {
        // Support older persisted Redux data.
        state.items ||= []
        state.selectedAddressIds ||= {}

        const address = { ...action.payload }
        const { customerId } = address

        if (!customerId) return

        const customerAddresses = state.items.filter(
          (item) => item.customerId === customerId,
        )

        const shouldBeDefault =
          address.isDefault || customerAddresses.length === 0

        if (shouldBeDefault) {
          state.items.forEach((item) => {
            if (item.customerId === customerId) {
              item.isDefault = false
            }
          })
        }

        address.isDefault = shouldBeDefault
        state.items.push(address)

        if (shouldBeDefault) {
          state.selectedAddressIds[customerId] = address.id
        }
      },

      prepare: ({ customerId, ...addressData }) => ({
        payload: {
          ...addressData,
          customerId,
          id: `ADDR-${nanoid(8).toUpperCase()}`,
          isDefault: Boolean(addressData.isDefault),
        },
      }),
    },

    updateAddress: (state, action) => {
      state.items ||= []
      state.selectedAddressIds ||= {}

      const { customerId, id, updates } = action.payload

      if (!customerId) return

      const address = state.items.find(
        (item) => item.id === id && item.customerId === customerId,
      )

      if (!address) return

      if (updates.isDefault === true) {
        state.items.forEach((item) => {
          if (item.customerId === customerId) {
            item.isDefault = false
          }
        })
      }

      Object.assign(address, updates)

      if (updates.isDefault === false) {
        const hasDefault = state.items.some(
          (item) =>
            item.customerId === customerId && item.isDefault,
        )

        if (!hasDefault) {
          const fallbackAddress = state.items.find(
            (item) => item.customerId === customerId,
          )

          if (fallbackAddress) {
            fallbackAddress.isDefault = true
          }
        }
      }
    },

    removeAddress: (state, action) => {
      state.items ||= []
      state.selectedAddressIds ||= {}

      const { customerId, id } = action.payload

      if (!customerId) return

      const addressExists = state.items.some(
        (item) => item.id === id && item.customerId === customerId,
      )

      if (!addressExists) return

      state.items = state.items.filter(
        (item) =>
          !(item.id === id && item.customerId === customerId),
      )

      if (state.selectedAddressIds[customerId] === id) {
        delete state.selectedAddressIds[customerId]
      }

      const customerAddresses = state.items.filter(
        (item) => item.customerId === customerId,
      )

      if (customerAddresses.length === 0) {
        delete state.selectedAddressIds[customerId]
        return
      }

      if (!customerAddresses.some((item) => item.isDefault)) {
        customerAddresses[0].isDefault = true
      }

      if (!state.selectedAddressIds[customerId]) {
        const defaultAddress = customerAddresses.find(
          (item) => item.isDefault,
        )

        state.selectedAddressIds[customerId] = defaultAddress.id
      }
    },

    selectAddress: (state, action) => {
      state.items ||= []
      state.selectedAddressIds ||= {}

      const { customerId, id } = action.payload

      if (!customerId) return

      const addressExists = state.items.some(
        (item) => item.id === id && item.customerId === customerId,
      )

      if (addressExists) {
        state.selectedAddressIds[customerId] = id
      }
    },

    setDefaultAddress: (state, action) => {
      state.items ||= []
      state.selectedAddressIds ||= {}

      const { customerId, id } = action.payload

      if (!customerId) return

      const addressExists = state.items.some(
        (item) => item.id === id && item.customerId === customerId,
      )

      if (!addressExists) return

      state.items.forEach((item) => {
        if (item.customerId === customerId) {
          item.isDefault = item.id === id
        }
      })

      state.selectedAddressIds[customerId] = id
    },
  },
})

export const {
  addAddress,
  updateAddress,
  removeAddress,
  selectAddress,
  setDefaultAddress,
} = addressesSlice.actions

export default addressesSlice.reducer
