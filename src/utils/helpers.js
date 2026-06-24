/**
 * Validation & Error Helpers
 * Combined validation and error handling utilities
 */

import { Colors } from '../theme';

// ============================================
// VALIDATION
// ============================================

/** Backend often returns http:// storage URLs; iOS ATS requires https. */
export const secureImageUri = url =>
  typeof url === 'string' ? url.replace(/^http:\/\//i, 'https://') : url;

export const isValidEmail = email => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = password => {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  if (password.length < 8) {
    return {
      isValid: false,
      message: 'Password must be at least 8 characters',
    };
  }
  return { isValid: true, message: '' };
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return { isValid: false, message: 'Please confirm your password' };
  }
  if (password !== confirmPassword) {
    return { isValid: false, message: 'Passwords do not match' };
  }
  return { isValid: true, message: '' };
};

export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return { isValid: false, message: `${fieldName} is required` };
  }
  return { isValid: true, message: '' };
};

export const isValidPhone = phone => {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone);
};

export const isValidUrl = url => {
  const urlPattern =
    /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_~.#?&//=]*)$/;
  return urlPattern.test(url);
};

// ============================================
// ERROR HANDLING
// ============================================

export const parseError = error => {
  if (!error.response) {
    if (error.message === 'Network Error') {
      return 'No internet connection. Please check your network.';
    }
    if (error.message.includes('timeout')) {
      return 'Request timed out. Please try again.';
    }
    return 'Something went wrong. Please try again.';
  }

  const { response } = error;
  const { data } = response;

  if (response.status === 422 && data?.errors) {
    const firstError = Object.values(data.errors)[0];
    if (Array.isArray(firstError)) {
      return firstError[0];
    }
    return firstError;
  }

  if (data?.message) {
    return data.message;
  }

  switch (response.status) {
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      return 'Session expired. Please login again.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'Resource not found.';
    case 500:
      return 'Server error. Please try again later.';
    default:
      return 'Something went wrong. Please try again.';
  }
};

export const logError = (context, error) => {
  console.error(`[ERROR] ${context}:`, error);
};

export const getErrorColor = () => Colors.error;

// ============================================
// API RESPONSE HELPERS
// ============================================

export const isSuccess = response => {
  return response?.status >= 200 && response?.status < 300;
};

export const extractData = response => {
  return response?.data?.data || response?.data;
};

export const createSuccessResponse = (data, message = null) => ({
  success: true,
  message,
  data,
});

export const createErrorResponse = (message, errors = null) => ({
  success: false,
  message,
  errors,
});

export default {
  secureImageUri,
  isValidEmail,
  validatePassword,
  validateConfirmPassword,
  validateRequired,
  isValidPhone,
  isValidUrl,
  parseError,
  logError,
  getErrorColor,
  isSuccess,
  extractData,
  createSuccessResponse,
  createErrorResponse,
};
