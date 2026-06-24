/**
 * Base Query with Authentication
 * Custom baseQuery for RTK Query with token handling
 *
 * Behavior:
 * - Auth-related endpoints (register, login, send-otp, verify-otp, logout, change-password, password/reset)
 *   plus subscription endpoints are forwarded to the real backend via fetchBaseQuery.
 * - All other endpoints remain mocked (preserve existing mock behavior) so we can implement
 *   auth APIs against the real backend without changing the rest of the app.
 */

import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getTokens } from '../../utils/secureStorage';
import {
  logApiRequest,
  logApiResponse,
  logApiError,
} from '../../utils/apiLogger';

// Define base URL - you may want to use environment variables
const BASE_URL = 'https://a7f8-39-49-164-132.ngrok-free.app/api';


// List of auth-related endpoints that should go to the real backend
const AUTH_PATHS = [
  '/register',
  '/verify-otp',
  '/send-otp',
  '/login',
  '/logout',
  '/change-password',
  '/password/reset',
  // include user/profile endpoints if you want them to be real as part of auth flows
  '/user',
  '/profile',
  '/user/profile',
  '/subscription/plans/all',
  '/subscription/subscribe',
  '/provider/details/addOrUpdate',
  // Provider home endpoints (treat as real calls)
  '/provider/all',
  // Provider services endpoints
  '/provider/service/all',
  '/provider/service',
  '/services', // service update/delete endpoints
  '/provider/service/status/update', // service status update endpoint
  '/provider/details', // provider details endpoint (e.g. /provider/details/:id) - should hit real backend
  '/categories/all',
  '/providers', // provider media delete e.g. /providers/:id/media/:mediaId
  '/customer/events/all',
  '/customer/services/all',
  // Ticket endpoints
  '/ticket',
  '/ticket/upcoming',
  '/ticket/download',
  // Profile endpoints
  '/profile',
  '/user/profile',
  '/profile/lang',
  // Favorites endpoints
  '/customer/favorites',
  // Logout endpoint
  '/logout',
];

const isAuthEndpoint = url => {
  if (!url) return false;
  // url may contain query params or ids; check startsWith or includes appropriately
  return AUTH_PATHS.some(
    p => url === p || url.startsWith(p + '/') || url.includes(p),
  );
};

// Real base query that uses fetchBaseQuery and attaches auth headers
const realBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: async (headers, { getState, extraOptions }) => {
    headers.set('Accept', 'application/json');

    if (extraOptions?.skipAuth) {
      return headers;
    }

    // Try getting token from redux state first
    const state = getState();
    let token = state?.auth?.token;

    if (!token) {
      const tokens = await getTokens();
      token = tokens?.accessToken;
    }

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  },
});

// Exported baseQuery that routes auth endpoints to real backend and keeps the rest mocked
export const baseQueryWithRefresh = async (args, api, extraOptions) => {
  const method = args.method || 'GET';
  const url = typeof args === 'string' ? args : args.url;
  const fullUrl = `${BASE_URL}${url}`;

  // Log request
  logApiRequest(method, fullUrl, args.body);

  // If this is an auth-related endpoint, forward to the real backend
  if (isAuthEndpoint(url)) {
    try {
      const result = await realBaseQuery(args, api, extraOptions);

      // Log response or error
      if (result.error) {
        logApiError(method, fullUrl, result.error);
      } else {
        logApiResponse(method, fullUrl, result.data, null);
      }

      return result;
    } catch (err) {
      logApiError(method, fullUrl, err);
      return { error: err };
    }
  }

  // Otherwise: preserve previous MOCK behavior for non-auth endpoints
  console.log(`[🧪 MOCK API] Intercepted ${method} ${fullUrl}`);

  // Add realistic network delay (500ms)
  await new Promise(resolve => setTimeout(resolve, 500));

  let mockData = { success: true };

  // Provide specific mock data based on URL if needed
  if (url === '/user' || url === '/user/profile' || url === '/profile') {
    mockData = {
      id: 1,
      name: 'Mock User',
      email: 'mock@example.com',
      role: 'customer',
    };
  } else if (url.includes('/providers')) {
    if (
      method === 'GET' &&
      !url.includes('/reviews') &&
      !url.includes('/availability')
    ) {
      mockData = [
        { id: '1', name: 'Mock Provider 1', category: 'DJ', rating: 5 },
        { id: '2', name: 'Mock Provider 2', category: 'Singer', rating: 4.8 },
      ];
    } else if (url.includes('/reviews')) {
      mockData = [{ id: '1', user: 'Fan 1', rating: 5, comment: 'Great!' }];
    }
  } else if (
    url.includes('/login') ||
    url.includes('/register') ||
    url.includes('/verify-otp')
  ) {
    // NOTE: auth endpoints are routed to real backend. This branch remains for completeness if
    // an auth endpoint is accidentally not matched by isAuthEndpoint above.
    mockData = {
      token: 'mock-jwt-token-12345',
      user: {
        id: 1,
        name: 'Mock User',
        email: 'mock@example.com',
        role: 'customer',
      },
    };
  }

  const result = { data: mockData };

  // Log response (mocking)
  logApiResponse(method, fullUrl, result.data, null);

  return result;
};

export default baseQueryWithRefresh;
