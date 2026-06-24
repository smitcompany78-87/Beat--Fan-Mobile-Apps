/**
 * Store Configuration
 * Redux store setup with RTK Query - using single baseApi with endpoint injection
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import { baseApi } from './api/baseApi';

// Ensure provider feature endpoints are registered at store initialization
// This imports the provider API file which calls baseApi.injectEndpoints
import '../features/provider/providerApi';
import '../features/customer/customerApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export default store;
