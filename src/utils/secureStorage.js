/**
 * Secure Storage Utility
 * Handles secure token storage using react-native-keychain
 * IMPORTANT: Tokens are ONLY stored in Keychain (secure storage), NEVER in AsyncStorage
 */

import * as Keychain from 'react-native-keychain';

// Keychain service names
const ACCESS_TOKEN_SERVICE = 'beatfan_access_token';
const REFRESH_TOKEN_SERVICE = 'beatfan_refresh_token';

/**
 * Store tokens securely
 * @param {string} accessToken - JWT access token
 * @param {string} refreshToken - JWT refresh token
 */
export const storeTokens = async (accessToken, refreshToken) => {
  try {
    // Store access token in Keychain (secure storage)
    await Keychain.setGenericPassword('accessToken', accessToken, {
      service: ACCESS_TOKEN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    });

    // Store refresh token in Keychain (secure storage)
    await Keychain.setGenericPassword('refreshToken', refreshToken, {
      service: REFRESH_TOKEN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    });

    console.log('✅ Tokens stored securely in Keychain');
  } catch (error) {
    console.error('❌ Keychain storage failed:', error);
    throw new Error('Failed to store tokens securely');
  }
};

/**
 * Get stored tokens from secure storage (Keychain only)
 * @returns {Promise<{accessToken: string|null, refreshToken: string|null}>}
 */
export const getTokens = async () => {
  try {
    // Get access token from Keychain
    const accessCredentials = await Keychain.getGenericPassword({
      service: ACCESS_TOKEN_SERVICE,
    });

    // Get refresh token from Keychain
    const refreshCredentials = await Keychain.getGenericPassword({
      service: REFRESH_TOKEN_SERVICE,
    });

    return {
      accessToken: accessCredentials ? accessCredentials.password : null,
      refreshToken: refreshCredentials ? refreshCredentials.password : null,
    };
  } catch (error) {
    console.error('❌ Keychain retrieval failed:', error);
    return { accessToken: null, refreshToken: null };
  }
};

/**
 * Clear all stored data from secure storage
 */
export const clearTokens = async () => {
  try {
    // Clear from Keychain
    await Keychain.resetGenericPassword({ service: ACCESS_TOKEN_SERVICE });
    await Keychain.resetGenericPassword({ service: REFRESH_TOKEN_SERVICE });
    console.log('✅ Tokens cleared from secure storage');
  } catch (error) {
    console.error('❌ Error clearing tokens:', error);
    throw error;
  }
};
