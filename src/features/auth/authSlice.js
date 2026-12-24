
import { createSlice } from '@reduxjs/toolkit'

const AUTH_STORAGE_KEY = 'sme-shopkart-auth'

const getStoredAuth = () => {
  try {
    const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY)

    return storedAuth ? JSON.parse(storedAuth) : null
  } catch {
    return null
  }
}

const saveAuth = (authData) => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData))
}

const clearStoredAuth = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

const storedAuth = getStoredAuth()

const initialState = {
  customer: storedAuth?.customer || null,
  isAuthenticated: Boolean(storedAuth?.customer),
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerCustomer: (state, action) => {
      state.customer = action.payload
      state.isAuthenticated = true
      state.status = 'succeeded'
      state.error = null

      saveAuth({ customer: action.payload })
    },

    loginCustomer: (state, action) => {
      state.customer = action.payload
      state.isAuthenticated = true
      state.status = 'succeeded'
      state.error = null

      saveAuth({ customer: action.payload })
    },

    updateCustomerProfile: (state, action) => {
      if (!state.customer) return

      state.customer = {
        ...state.customer,
        ...action.payload,
      }

      saveAuth({ customer: state.customer })
    },

    logoutCustomer: (state) => {
      state.customer = null
      state.isAuthenticated = false
      state.status = 'idle'
      state.error = null

      clearStoredAuth()
    },

    setAuthError: (state, action) => {
      state.status = 'failed'
      state.error = action.payload
    },

    clearAuthError: (state) => {
      state.status = 'idle'
      state.error = null
    },
  },
})

export const {
  registerCustomer,
  loginCustomer,
  updateCustomerProfile,
  logoutCustomer,
  setAuthError,
  clearAuthError,
} = authSlice.actions

export default authSlice.reducer
