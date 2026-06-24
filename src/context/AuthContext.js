/**
 * Auth Context
 * Authentication state management
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { clearTokens, getTokens } from '../utils/secureStorage';
import { getUserRole, clearUserRole } from '../utils/storage';
import { useLogoutMutation } from '../features/auth/authApi';
import { useGetProfileQuery, userApi } from '../features/user/userApi';
import { store } from '../store';
import { getRegistrationState } from '../utils/storage';
import { prefetchProviderBootstrap } from '../features/provider/prefetchProviderBootstrap';
import { prefetchCustomerBootstrap } from '../features/customer/prefetchCustomerBootstrap';
import { customerApi } from '../features/customer/customerApi';

// TESTING: Set to true to simulate logged-in provider
const TESTING_PROVIDER_LOGGED_IN = false;

// TESTING: Set to true to force logout and show login screen on app start
const TESTING_FORCE_LOGOUT = false;

const AuthContext = createContext(null);

export const normalizeUser = userData => ({
  ...userData,
  role: userData?.role || userData?.type,
  subscription: userData?.subscription ?? userData?.subscription_plan ?? null,
});

const getRecoveryRegistrationData = userData => ({
  name: userData?.name || '',
  email: userData?.email || '',
  phone: userData?.phone || '',
  type: userData?.role || userData?.type || 'provider',
});

const providerNeedsDetails = userData =>
  userData?.role === 'provider' && userData?.user_detail == null;

const providerNeedsSubscription = userData =>
  userData?.role === 'provider' &&
  (userData?.subscription == null || userData?.subscription === '');

/**
 * Auth Provider Component
 * @param {object} props
 * @param {React.ReactNode} props.children - Child components
 */
export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [shouldFetchProfile, setShouldFetchProfile] = useState(false);
  const [pendingRegistration, setPendingRegistration] = useState(null);

  // RTK Query logout mutation
  const [logoutMutation] = useLogoutMutation();

  // Fetch user profile. Enabled only when token exists and we want to fetch
  const { data: profileData, error: profileError } = useGetProfileQuery(
    undefined,
    {
      skip: !shouldFetchProfile,
    },
  );

  // Check for any saved registration state and set it into context
  // This is used by Navigators to restore the flow after app restart
  const checkPendingRegistration = async () => {
    try {
      const saved = await getRegistrationState();
      if (saved) {
        setPendingRegistration(saved);
        console.log(
          '🔁 Found saved registration state:',
          saved.currentScreen,
          'phone:',
          saved.registrationData?.phone || saved.phone || 'N/A',
        );
      } else {
        setPendingRegistration(prev =>
          prev?.currentScreen?.includes('Recovery') ? prev : null,
        );
        console.log('🔁 No saved registration state');
      }
    } catch (error) {
      console.error('Error checking pending registration:', error);
    }
  };

  // Handle profile data fetch
  useEffect(() => {
    const data = profileData?.data;
    const error = profileError;

    if (data) {
      // Normalize user object: ensure `role` exists (backend may return `type` instead)
      const normalized = normalizeUser(data);
      setUserState(normalized);
      setIsAuthenticated(true);
      setIsLoading(false);

      // Check for pending registration after profile loads
      checkPendingRegistration();

      // Fallback: if role wasn't saved in AsyncStorage yet (first login after update),
      // pre-fetch based on profile data
      if (normalized.role === 'provider') {
        try {
          prefetchProviderBootstrap('Fallback (from profile)');
        } catch (e) {
          console.warn('Could not pre-fetch provider data:', e);
        }
      } else if (normalized.role === 'customer') {
        try {
          prefetchCustomerBootstrap('Fallback (from profile)');
        } catch (e) {
          console.warn('Could not pre-fetch customer data:', e);
        }
      }

      if (providerNeedsDetails(normalized)) {
        setPendingRegistration(prev => {
          if (prev?.currentScreen === 'ProviderTypeRecovery') {
            return prev;
          }

          return {
            currentScreen: 'ProviderTypeRecovery',
            registrationData: getRecoveryRegistrationData(normalized),
            providerType:
              normalized?.user_detail?.provider_type ||
              normalized?.provider_type ||
              null,
          };
        });
      } else if (providerNeedsSubscription(normalized)) {
        setPendingRegistration(prev => {
          if (prev?.currentScreen === 'SubscriptionRecovery') {
            return prev;
          }

          return {
            currentScreen: 'SubscriptionRecovery',
            registrationData: getRecoveryRegistrationData(normalized),
            providerType:
              normalized?.user_detail?.provider_type ||
              normalized?.provider_type,
          };
        });
      }

      console.log(
        '✅ User profile loaded:',
        normalized.name || normalized.email || normalized.id,
      );
      return;
    }

    if (error) {
      // If profile fetch failed (invalid token, expired), clear tokens + role and ensure logged out
      console.warn('Profile fetch failed, clearing tokens');
      (async () => {
        try {
          await clearTokens();
          await clearUserRole();
        } catch (e) {
          // ignore
        }
        setUserState(null);
        setIsAuthenticated(false);
        setShouldFetchProfile(false);
        setIsLoading(false);
      })();
    }
  }, [profileData, profileError]);

  // Check auth status on mount
  useEffect(() => {
    checkAuthStatus();
    // Also check for any saved registration state (covers unauthenticated signup resume)
    checkPendingRegistration();
  }, []);

  /**
   * Check if user is authenticated
   */
  const checkAuthStatus = async () => {
    // TESTING: Force logout to show login screen
    if (TESTING_FORCE_LOGOUT) {
      await clearTokens();
      setUserState(null);
      setIsAuthenticated(false);
      setIsLoading(false);
      console.log('🧪 TESTING MODE: Force logged out to show login screen');
      return;
    }

    // TESTING: Skip auth check and simulate logged-in provider
    if (TESTING_PROVIDER_LOGGED_IN) {
      const mockProviderUser = {
        id: 'test-provider-123',
        name: 'Test Provider',
        email: 'provider@test.com',
        role: 'provider',
      };
      setUserState(mockProviderUser);
      setIsAuthenticated(true);
      setIsLoading(false);
      console.log(
        '🧪 TESTING MODE: Logged in as provider',
        mockProviderUser.name,
      );
      return;
    }

    let loggedIn = false;
    try {
      // Check if tokens exist in secure storage
      const tokens = await getTokens();
      console.log(
        '🔐 Splash auth token from secure storage:',
        tokens.accessToken,
      );
      loggedIn = !!tokens.accessToken;

      if (loggedIn) {
        // Enable profile fetching immediately
        setShouldFetchProfile(true);

        // Read saved user role instantly (no need to wait for profile)
        const role = await getUserRole();

        if (role === 'provider') {
          try {
            prefetchProviderBootstrap(`Splash (role: ${role})`);
          } catch (e) {
            console.warn('Could not pre-fetch provider data:', e);
          }
        } else if (role === 'customer') {
          try {
            prefetchCustomerBootstrap(`Splash (role: ${role})`);
          } catch (e) {
            console.warn('Could not pre-fetch customer data:', e);
          }
        } else {
          console.log(
            '➡️ Splash: No saved role, will pre-fetch after profile loads',
          );
        }
      } else {
        // No token -> not authenticated
        setIsAuthenticated(false);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
      setIsLoading(false);
    }
  };

  /**
   * Login function - tokens are handled by secureStorage via authApi
   * @param {object} data - Login data (tokens and user)
   */
  const login = async data => {
    try {
      const { user: userData } = data;

      if (!userData) {
        console.warn('AuthContext login: No user data provided');
        return;
      }

      const normalized = normalizeUser(userData);
      setUserState(normalized);
      setIsAuthenticated(true);
      setShouldFetchProfile(true);

      // Seed getProfile cache so profile tab (and AuthContext) reuse login payload
      store.dispatch(
        userApi.util.upsertQueryData('getProfile', undefined, {
          data: normalized,
        }),
      );

      console.log('✅ AuthContext login successful for user:', normalized.name);

      // After first-time login, warm provider data in parallel
      if (normalized.role === 'provider') {
        try {
          prefetchProviderBootstrap('Post-login');
        } catch (e) {
          console.warn('Could not initiate provider queries after login:', e);
        }
      } else if (normalized.role === 'customer') {
        try {
          prefetchCustomerBootstrap('Post-login');
        } catch (e) {
          console.warn('Could not initiate customer queries after login:', e);
        }
      }
    } catch (error) {
      console.error('❌ AuthContext login error:', error);
      throw error;
    }
  };

  /**
   * Logout function
   */
  const logout = async () => {
    setIsLoggingOut(true);
    // Immediately stop the profile query so it doesn't re-fire with cached data
    setShouldFetchProfile(false);
    try {
      // Call logout API first to invalidate token on server
      await logoutMutation().unwrap();
    } catch (error) {
      console.error('API logout error:', error);
      // Continue with local logout even if API call fails
    } finally {
      // Clear RTK Query caches to prevent refetches after logout
      store.dispatch(userApi.util.resetApiState());
      store.dispatch(customerApi.util.resetApiState());
      // Clear tokens from secure storage + role from AsyncStorage
      await clearTokens();
      await clearUserRole();
      setUserState(null);
      setIsAuthenticated(false);
      setIsLoggingOut(false);
    }
  };

  /**
   * Update user data
   * @param {object} userData - Updated user data
   */
  const updateUser = async userData => {
    setUserState(userData);
  };

  const value = {
    user,
    isLoading,
    isAuthenticated,
    isLoggingOut,
    login,
    logout,
    updateUser,
    checkAuthStatus,
    pendingRegistration,
    setPendingRegistration,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use auth context
 * @returns {object} Auth context value
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
