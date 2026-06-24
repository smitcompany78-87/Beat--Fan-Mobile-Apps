/**
 * Auth Slice
 * Minimal Redux slice for authentication - only manages token state
 * RTK Query handles all API state (user, loading, error)
 */

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: null, // Only store token in Redux - actual tokens in secure storage
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set authentication state
    setAuthenticated: (state, action) => {
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    // Clear authentication state
    clearAuthentication: state => {
      state.token = null;
      state.isAuthenticated = false;
      // Note: Tokens are cleared by AuthContext, not here to avoid duplication
    },
  },
});

export const { setAuthenticated, clearAuthentication } = authSlice.actions;

// Selectors
export const selectIsAuthenticated = state => state.auth.isAuthenticated;
export const selectToken = state => state.auth.token;

export default authSlice.reducer;
