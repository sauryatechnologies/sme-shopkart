
import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  selectedAddressId: null,
}

const addressesSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    addAddress: {
      reducer: (state, action) => {
        const address = { ...action.payload }
        const shouldBeDefault =
          address.isDefault || state.items.length === 0

        if (shouldBeDefault) {
          state.items.forEach((item) => {
            item.isDefault = false
          })
        }

        address.isDefault = shouldBeDefault
        state.items.push(address)

        if (shouldBeDefault) {
          state.selectedAddressId = address.id
        }
      },
      prepare: (addressData) => ({
        payload: {
          ...addressData,
          id: `ADDR-${nanoid(8).toUpperCase()}`,
          isDefault: Boolean(addressData.isDefault),
        },
      }),
    },

    updateAddress: (state, action) => {
      const { id, updates } = action.payload

      const address = state.items.find((item) => item.id === id)

      if (!address) return

      if (updates.isDefault === true) {
        state.items.forEach((item) => {
          item.isDefault = false
        })
      }

      Object.assign(address, updates)

      if (updates.isDefault === false && address.isDefault === false) {
        const fallbackAddress = state.items.find(
          (item) => item.isDefault,
        )

        if (!fallbackAddress && state.items.length > 0) {
          state.items[0].isDefault = true
        }
      }
    },

    removeAddress: (state, action) => {
      const removedAddressId = action.payload

      state.items = state.items.filter(
        (item) => item.id !== removedAddressId,
      )

      if (state.selectedAddressId === removedAddressId) {
        state.selectedAddressId = null
      }

      if (state.items.length === 0) {
        state.selectedAddressId = null
        return
      }

      if (!state.items.some((item) => item.isDefault)) {
        state.items[0].isDefault = true
      }

      if (!state.selectedAddressId) {
        const defaultAddress = state.items.find(
          (item) => item.isDefault,
        )

        state.selectedAddressId = defaultAddress.id
      }
    },

    selectAddress: (state, action) => {
      const addressExists = state.items.some(
        (item) => item.id === action.payload,
      )

      if (addressExists) {
        state.selectedAddressId = action.payload
      }
    },

    setDefaultAddress: (state, action) => {
      const addressExists = state.items.some(
        (item) => item.id === action.payload,
      )

      if (!addressExists) return

      state.items.forEach((item) => {
        item.isDefault = item.id === action.payload
      })

      state.selectedAddressId = action.payload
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
