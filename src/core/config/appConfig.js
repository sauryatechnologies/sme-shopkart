
const appConfig = {
  appName: 'SME ShopKart',
  appVersion: '1.0.0',

  dataSource: 'static',

  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || '',
    timeout: 15000,
  },

  storage: {
    prefix: 'sme-shopkart',
  },

  features: {
    authentication: true,
    wishlist: true,
    coupons: true,
    simulatedPayments: true,
  },
}

export default appConfig
