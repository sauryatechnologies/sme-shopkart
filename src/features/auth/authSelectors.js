
export const selectCurrentCustomer = (state) =>
  state.auth.customer

export const selectIsAuthenticated = (state) =>
  state.auth.isAuthenticated

export const selectAuthStatus = (state) =>
  state.auth.status

export const selectAuthError = (state) =>
  state.auth.error

export const selectCustomerName = (state) =>
  state.auth.customer?.name || ''

export const selectCustomerEmail = (state) =>
  state.auth.customer?.email || ''
