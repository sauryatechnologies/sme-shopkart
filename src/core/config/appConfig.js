
import { DATA_SOURCES } from '../constants/appConstants.js'

const configuredDataSource = import.meta.env.VITE_DATA_SOURCE || DATA_SOURCES.STATIC

const supportedDataSources = Object.values(DATA_SOURCES)

const dataSource = supportedDataSources.includes(configuredDataSource)
  ? configuredDataSource
  : DATA_SOURCES.STATIC

const appConfig = {
  appName: 'SME ShopKart',
  appVersion: '1.0.0',

  dataSource,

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
