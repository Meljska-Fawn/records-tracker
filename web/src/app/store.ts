import { configureStore } from '@reduxjs/toolkit'
import { requestsApi } from '../api/requestsApi'
import statusFilterReducer from '../features/statusFilter/statusFilterSlice'

// A function that builds a fresh store. Tests call it so each test starts with clean state.
export const makeStore = () =>
  configureStore({
    reducer: {
      [requestsApi.reducerPath]: requestsApi.reducer,
      statusFilter: statusFilterReducer,
    },
    // The API middleware handles caching and reloading.
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(requestsApi.middleware),
  })

export const store = makeStore()

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
