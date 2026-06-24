/**
 * Auth API
 * RTK Query endpoints for authentication using endpoint injection
 */

import { baseApi } from '../../store/api/baseApi';

// Inject endpoints into baseApi
export const authApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    // Register user
    register: builder.mutation({
      query: userData => ({
        url: '/register',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['User', 'Auth'],
    }),

    // Send OTP
    sendOtp: builder.mutation({
      query: ({ phone, type = 'register' }) => ({
        url: '/send-otp',
        method: 'POST',
        body: { phone, type },
      }),
    }),

    // Verify OTP
    verifyOtp: builder.mutation({
      query: ({ phone, token }) => ({
        url: '/verify-otp',
        method: 'POST',
        body: { phone, token },
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),

    // Login
    login: builder.mutation({
      query: credentials => ({
        url: '/login',
        method: 'POST',
        body: credentials,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['User', 'Auth'],
    }),

    // Logout
    logout: builder.mutation({
      query: () => ({
        url: '/logout',
        method: 'POST',
      }),
      // Don't invalidate tags - we handle cache clearing manually in AuthContext
    }),

    // Change password
    changePassword: builder.mutation({
      query: passwordData => ({
        url: '/change-password',
        method: 'POST',
        body: passwordData,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),

    // Reset password
    resetPassword: builder.mutation({
      query: resetData => ({
        url: '/password/reset',
        method: 'POST',
        body: resetData,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
  }),
});

// Export hooks
export const {
  useRegisterMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useLoginMutation,
  useLogoutMutation,
  useChangePasswordMutation,
  useResetPasswordMutation,
} = authApi;
