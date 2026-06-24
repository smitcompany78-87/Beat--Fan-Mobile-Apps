/**
 * Auth Hooks
 * Custom hooks for authentication flows and business logic
 */

import { useDispatch } from 'react-redux';
import {
  useLoginMutation,
  useRegisterMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useLogoutMutation,
} from './authApi';
import {
  setAuthenticated,
  clearAuthentication,
} from '../../store/slices/authSlice';
import { storeTokens } from '../../utils/secureStorage';
import { storeUserRole } from '../../utils/storage';

// Registration flow hook
export const useRegisterFlow = () => {
  const [sendOtp, { isLoading: sendOtpLoading }] = useSendOtpMutation();
  const [verifyOtp, { isLoading: verifyOtpLoading }] = useVerifyOtpMutation();
  const [register, { isLoading: registerLoading }] = useRegisterMutation();
  const dispatch = useDispatch();

  const registerUser = async userData => {
    try {
      // Step 1: Send OTP
      await sendOtp({
        phone: userData.phone,
        type: 'register',
      }).unwrap();

      // Step 2: Verify OTP (this would typically be done in a separate step)
      // await verifyOtp({ phone: userData.phone, token: otpToken }).unwrap();

      // Step 3: Register user
      const response = await register({
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        type: userData.type,
        password: userData.password,
        password_confirmation: userData.password_confirmation,
      }).unwrap();

      // Store tokens securely
      if (response.token) {
        await storeTokens(response.token, response.refreshToken);
        // Store user role for splash screen instant access
        if (response.user?.type) {
          await storeUserRole(response.user.type);
        } else if (userData.type) {
          await storeUserRole(userData.type);
        }
        dispatch(setAuthenticated({ token: response.token }));
      }

      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    registerUser,
    isLoading: sendOtpLoading || verifyOtpLoading || registerLoading,
  };
};

// Login hook with token storage
export const useAuth = () => {
  const [login, { isLoading: loginLoading }] = useLoginMutation();
  const [logout, { isLoading: logoutLoading }] = useLogoutMutation();
  const dispatch = useDispatch();

  const loginUser = async credentials => {
    try {
      const response = await login(credentials).unwrap();

      // Store tokens securely
      if (response.token) {
        await storeTokens(response.token, response.refreshToken);
        // Store user role for splash screen instant access
        if (response.user?.type) {
          await storeUserRole(response.user.type);
        }
        dispatch(setAuthenticated({ token: response.token }));
      }

      return response;
    } catch (error) {
      throw error;
    }
  };

  const logoutUser = async () => {
    try {
      await logout().unwrap();
      dispatch(clearAuthentication());
    } catch (error) {
      // Even if logout API fails, clear local state
      dispatch(clearAuthentication());
      throw error;
    }
  };

  return {
    loginUser,
    logoutUser,
    isLoading: loginLoading || logoutLoading,
  };
};

// OTP verification hook
export const useOtpVerification = () => {
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  const verifyUserOtp = async ({ phone, token }) => {
    try {
      const response = await verifyOtp({ phone, token }).unwrap();
      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    verifyUserOtp,
    isLoading,
  };
};

// Password reset flow hook
export const usePasswordResetFlow = () => {
  const [sendOtp, { isLoading: sendOtpLoading }] = useSendOtpMutation();
  const [resetPassword, { isLoading: resetLoading }] =
    useResetPasswordMutation();

  const resetUserPassword = async resetData => {
    try {
      // Step 1: Send OTP for password reset
      await sendOtp({
        phone: resetData.phone,
        type: 'reset',
      }).unwrap();

      // Step 2: Reset password (typically done after OTP verification)
      const response = await resetPassword({
        phone: resetData.phone,
        password: resetData.password,
        password_confirmation: resetData.password_confirmation,
      }).unwrap();

      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    resetUserPassword,
    isLoading: sendOtpLoading || resetLoading,
  };
};
