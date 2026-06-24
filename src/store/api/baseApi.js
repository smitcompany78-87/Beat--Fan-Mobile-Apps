/**
 * Base API Configuration
 * RTK Query base API with clean endpoint injection pattern
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithRefresh } from './baseQueryWithAuth';

// Create base API slice
export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: baseQueryWithRefresh,
  tagTypes: [
    'User',
    'Auth',
    'Workout',
    'Activity',
    'Goal',
    'Journal',
    'Notification',
    'Profile',
    'Provider',
    'ProviderDetail',
    'Service',
    'Booking',
    'Availability',
    'Review',
    'Payment',
    'Subscription',
    'Event',
    'Order',
    'Category',
    'Ticket',
  ],
  endpoints: () => ({}),
});

export default baseApi;
