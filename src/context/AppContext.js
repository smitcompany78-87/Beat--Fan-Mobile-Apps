/**
 * App Context
 * Global app state management (toast, loading, etc.)
 */

import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

/**
 * App Provider Component
 * @param {object} props
 * @param {React.ReactNode} props.children - Child components
 */
export const AppProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    type: 'signup', // signup, login, sentCode
    // optional: title, message, button texts, callbacks, height, style, showLoading
  });

  /**
   * Show loading indicator
   * @param {boolean} loading - Loading state
   */
  const showLoading = useCallback((loading = true) => {
    setIsLoading(loading);
  }, []);

  /**
   * Show toast message
   * Can be called with a string type (e.g. 'signup') or an options object:
   * showToast('signup') or showToast({ type: 'custom', title: 'Error', message: 'Something' })
   * @param {string|object} typeOrOptions - Toast type or options object
   */
  const showToast = useCallback((typeOrOptions = 'signup') => {
    if (typeof typeOrOptions === 'string') {
      setToast({
        visible: true,
        type: typeOrOptions,
      });
    } else if (typeof typeOrOptions === 'object' && typeOrOptions !== null) {
      setToast({
        visible: true,
        // Merge provided options (type, title, message, etc.)
        ...typeOrOptions,
      });
    }
  }, []);

  /**
   * Hide toast
   */
  const hideToast = useCallback(() => {
    setToast(prev => ({
      ...prev,
      visible: false,
    }));
  }, []);

  /**
   * Hide toast and reset state
   */
  const onToastHidden = useCallback(() => {
    setToast({
      visible: false,
      type: 'signup',
    });
  }, []);

  /**
   * Show signup success toast
   */
  const showSignupSuccess = useCallback(() => {
    showToast('signup');
  }, [showToast]);

  /**
   * Show login success toast
   */
  const showLoginSuccess = useCallback(() => {
    showToast('login');
  }, [showToast]);

  /**
   * Show reset code sent toast
   */
  const showCodeSent = useCallback(() => {
    showToast('sentCode');
  }, [showToast]);

  /**
   * Show sending OTP loading toast
   */
  const showSendingOTP = useCallback(() => {
    showToast('sendingOTP');
  }, [showToast]);

  const value = {
    isLoading,
    showLoading,
    toast,
    showToast,
    hideToast,
    onToastHidden,
    showSignupSuccess,
    showLoginSuccess,
    showCodeSent,
    showSendingOTP,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

/**
 * Custom hook to use app context
 * @returns {object} App context value
 */
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
