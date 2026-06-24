/**
 * useToast Hook
 * Custom hook for showing toast messages
 */

import { useApp } from '../context/AppContext';

/**
 * Custom hook to show toast messages
 * @returns {object} Toast functions and state
 */
export const useToast = () => {
  const {
    toast,
    showToast,
    hideToast,
    onToastHidden,
    showSignupSuccess,
    showLoginSuccess,
    showCodeSent,
    showSendingOTP,
  } = useApp();

  return {
    toast,
    showToast,
    hideToast,
    onToastHidden,
    showSignupSuccess,
    showLoginSuccess,
    showCodeSent,
    showSendingOTP,
  };
};

export default useToast;
