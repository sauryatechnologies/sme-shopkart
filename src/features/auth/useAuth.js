
import { useDispatch, useSelector } from 'react-redux'

import {
  registerCustomer,
  loginCustomer,
  updateCustomerProfile,
  logoutCustomer,
  setAuthError,
  clearAuthError,
} from './authSlice.js'

import authService from '../../services/auth/authService.js'

function useAuth() {
  const dispatch = useDispatch()

  const customer = useSelector((state) => state.auth.customer)
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated,
  )
  const error = useSelector((state) => state.auth.error)

  async function register(formData) {
    try {
      dispatch(clearAuthError())

      const customerData = await authService.register(formData)

      dispatch(registerCustomer(customerData))

      return customerData
    } catch (err) {
      dispatch(setAuthError(err.message))
      throw err
    }
  }

  async function login(credentials) {
    try {
      dispatch(clearAuthError())

      const customerData = await authService.login(credentials)

      dispatch(loginCustomer(customerData))

      return customerData
    } catch (err) {
      dispatch(setAuthError(err.message))
      throw err
    }
  }

  function updateProfile(profileData) {
    try {
      dispatch(clearAuthError())

      const updatedCustomer = authService.updateProfile({
        customerId: customer.id,
        ...profileData,
      })

      dispatch(updateCustomerProfile(updatedCustomer))

      return updatedCustomer
    } catch (err) {
      dispatch(setAuthError(err.message))
      throw err
    }
  }

  function logout() {
    dispatch(logoutCustomer())
  }

  return {
    customer,
    isAuthenticated,
    error,
    register,
    login,
    updateProfile,
    logout,
  }
}

export default useAuth
