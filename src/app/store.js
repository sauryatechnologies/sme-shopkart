
import { configureStore } from '@reduxjs/toolkit'
import {
  persistReducer,
  persistStore,
} from 'redux-persist'

import appConfig from '../core/config/appConfig.js'
import rootReducer from './rootReducer.js'

// Browser localStorage adapter for Redux Persist
const storage = {
  getItem: (key) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key, value) => Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key) => Promise.resolve(localStorage.removeItem(key)),
}

const persistConfig = {
  key: 'root',
  keyPrefix: `${appConfig.storage.prefix}:`,
  storage,
  whitelist: ['cart', 'wishlist', 'orders', 'addresses'],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/FLUSH',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PERSIST',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
    }),
})

export const persistor = persistStore(store)
