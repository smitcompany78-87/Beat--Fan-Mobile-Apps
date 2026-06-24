/**
 * Storage Utilities
 * For non-sensitive data only (theme, language, preferences)
 * IMPORTANT: Never store tokens or sensitive data here - use secureStorage.js instead
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys for non-sensitive data only
const STORAGE_KEYS = {
  language: '@beatfan_language',
  theme: '@beatfan_theme',
  preferences: '@beatfan_preferences',
  onboardingShown: '@beatfan_onboarding_shown',
  registrationState: '@beatfan_registration_state',
  userRole: '@beatfan_user_role',
};

/**
 * Save language preference
 * @param {string} languageCode - Language code (e.g., 'en', 'ar')
 */
export const setLanguage = async languageCode => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.language, languageCode);
  } catch (error) {
    console.error('Error saving language:', error);
  }
};

/**
 * Get saved language preference
 * @returns {Promise<string|null>}
 */
export const getLanguage = async () => {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.language);
  } catch (error) {
    console.error('Error getting language:', error);
    return null;
  }
};

/**
 * Save theme preference
 * @param {string} theme - Theme name (e.g., 'light', 'dark')
 */
export const setTheme = async theme => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

/**
 * Get saved theme preference
 * @returns {Promise<string|null>}
 */
export const getTheme = async () => {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.theme);
  } catch (error) {
    console.error('Error getting theme:', error);
    return null;
  }
};

/**
 * Save user preferences
 * @param {object} preferences - User preferences object
 */
export const setPreferences = async preferences => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.preferences,
      JSON.stringify(preferences),
    );
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
};

/**
 * Get user preferences
 * @returns {Promise<object|null>}
 */
export const getPreferences = async () => {
  try {
    const preferences = await AsyncStorage.getItem(STORAGE_KEYS.preferences);
    return preferences ? JSON.parse(preferences) : null;
  } catch (error) {
    console.error('Error getting preferences:', error);
    return null;
  }
};

/**
 * Set onboarding shown flag
 */
export const setOnboardingShown = async () => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.onboardingShown, 'true');
  } catch (error) {
    console.error('Error setting onboarding shown:', error);
  }
};

/**
 * Store user role (used for instant role detection on splash)
 * @param {string} role - User role (provider/customer)
 */
export const storeUserRole = async role => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.userRole, role);
    console.log(`✅ User role stored in AsyncStorage: ${role}`);
  } catch (error) {
    console.error('Error saving user role:', error);
  }
};

/**
 * Get stored user role
 * @returns {Promise<string|null>}
 */
export const getUserRole = async () => {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.userRole);
  } catch (error) {
    console.error('Error getting user role:', error);
    return null;
  }
};

/**
 * Clear stored user role
 */
export const clearUserRole = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.userRole);
    console.log('✅ User role cleared from AsyncStorage');
  } catch (error) {
    console.error('Error clearing user role:', error);
  }
};

/**
 * Check if onboarding has been shown
 * @returns {Promise<boolean>}
 */
export const hasOnboardingBeenShown = async () => {
  try {
    const shown = await AsyncStorage.getItem(STORAGE_KEYS.onboardingShown);
    return shown === 'true';
  } catch (error) {
    console.error('Error checking onboarding status:', error);
    return false;
  }
};

/**
 * Save registration state for provider flow
 * @param {object} state - Registration state { currentScreen, registrationData, providerType }
 */
export const setRegistrationState = async state => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.registrationState,
      JSON.stringify(state),
    );
    console.log('✅ Registration state saved:', state.currentScreen);
  } catch (error) {
    console.error('Error saving registration state:', error);
  }
};

/**
 * Get saved registration state
 * @returns {Promise<object|null>}
 */
export const getRegistrationState = async () => {
  try {
    const state = await AsyncStorage.getItem(STORAGE_KEYS.registrationState);
    return state ? JSON.parse(state) : null;
  } catch (error) {
    console.error('Error getting registration state:', error);
    return null;
  }
};

/**
 * Clear registration state
 */
export const clearRegistrationState = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.registrationState);
    console.log('✅ Registration state cleared');
  } catch (error) {
    console.error('Error clearing registration state:', error);
  }
};

/**
 * Clear all non-sensitive data
 */
export const clearNonSensitiveData = async () => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.language,
      STORAGE_KEYS.theme,
      STORAGE_KEYS.preferences,
      STORAGE_KEYS.onboardingShown,
      STORAGE_KEYS.registrationState,
    ]);
    console.log('✅ Non-sensitive data cleared');
  } catch (error) {
    console.error('Error clearing non-sensitive data:', error);
  }
};

export default {
  setLanguage,
  getLanguage,
  setTheme,
  getTheme,
  setPreferences,
  getPreferences,
  setOnboardingShown,
  hasOnboardingBeenShown,
  setRegistrationState,
  getRegistrationState,
  clearRegistrationState,
  clearNonSensitiveData,
  storeUserRole,
  getUserRole,
  clearUserRole,
};
