# Demo Data Implementation Guide

## Overview

This document describes the centralized demo data system implemented to ensure no screen appears empty when APIs are not available. The system provides comprehensive mock data for both provider and customer views.

## Implementation Summary

### 1. Centralized Demo Data File

**Location:** `src/data/demoData.js`

This file contains all mock data organized into the following categories:

#### Data Categories:

1. **Providers** (`DEMO_PROVIDERS`)

   - Individual providers (4 entries)
   - Bands (3 entries)
   - Companies (3 entries)
   - Total: 10 providers across different categories

2. **Services** (`DEMO_SERVICES`)

   - 10 services across various categories
   - Mix of active and inactive statuses
   - Realistic pricing and descriptions

3. **Events** (`DEMO_EVENTS`)

   - 6 events with different configurations
   - Multi-day and single-day events
   - Theater and non-theater layouts
   - Various ticket types and pricing

4. **User Profiles** (`DEMO_USER_PROFILES`)

   - Customer profile
   - Provider profile

5. **Notifications** (`DEMO_NOTIFICATIONS`)

   - 5 notifications of different types
   - Order, message, promotion, reminder, and system notifications

6. **Reviews** (`DEMO_REVIEWS`)

   - Reviews organized by provider ID
   - Realistic ratings and comments

7. **Orders** (`DEMO_ORDERS`)

   - 2 sample orders with full details
   - Different statuses (confirmed, pending)

8. **Service Categories** (`DEMO_SERVICE_CATEGORIES`)
   - 9 different service categories with counts

### 2. Helper Functions

The demo data file exports several helper functions for easy data access:

```javascript
// Get all providers as a flat array
getAllProviders();

// Get providers by type (individual, band, company)
getProvidersByType(type);

// Get provider by ID
getProviderById(id);

// Get services by category
getServicesByCategory(category);

// Get services by status (active, inactive)
getServicesByStatus(status);

// Get service by ID
getServiceById(id);

// Get all events
getAllEvents();

// Get event by ID
getEventById(id);

// Get notifications
getNotifications();

// Get reviews for a provider
getReviewsForProvider(providerId);

// Get orders for a user
getOrdersForUser(userId);

// Search providers
searchProviders(query);

// Search services
searchServices(query);

// Check if demo mode is enabled
isDemoModeEnabled();
```

### 3. Updated Screens

The following screens have been updated to use demo data as a fallback:

#### Provider Screens:

1. **BrowseScreen** (`src/screens/Provider/Browse/BrowseScreen.js`)

   - Falls back to demo providers when API fails
   - Filters by type (individual, band, company)

2. **ServicesScreen** (`src/screens/Provider/Services/ServicesScreen.js`)

   - Falls back to demo services when API fails
   - Supports search and filtering

3. **ProviderProfileDetailsScreen** (`src/screens/Provider/Browse/ProviderProfileDetailsScreen.js`)

   - Falls back to demo provider data when API fails
   - Shows comprehensive provider information

4. **ProviderNotificationScreen** (`src/screens/Provider/Notification/ProviderNotificationScreen.js`)
   - Uses demo notifications data
   - Shows various notification types

#### Customer Screens:

1. **TicketScreen** (`src/screens/Customer/Tickets/TicketScreen.js`)
   - Converts demo orders to ticket format
   - Shows upcoming events

## Usage Examples

### Using Demo Data in a New Screen

```javascript
import {
  getProvidersByType,
  getProviderById,
  getAllProviders,
} from '../../../data/demoData';

// Get all individual providers
const individualProviders = getProvidersByType('individual');

// Get a specific provider
const provider = getProviderById('prov-001');

// Search providers
const searchResults = searchProviders('DJ');
```

### Fallback Pattern

The recommended pattern for using demo data as a fallback:

```javascript
const { data: apiData, isLoading, error } = useSomeQuery(params);

// Use API data if available, otherwise fall back to demo data
const data = apiData && apiData.length > 0 ? apiData : getDemoDataByType(type);
```

## Data Structure Examples

### Provider Object Structure

```javascript
{
  id: 'prov-001',
  name: 'Ahmed Hassan',
  type: 'individual',
  category: 'DJ',
  location: 'Dubai, UAE',
  price: { startingFrom: 500, currency: 'USD' },
  rating: 4.8,
  reviewCount: 124,
  description: 'Professional DJ with 10+ years of experience...',
  verified: true,
  responseRate: 98,
  responseTime: 'within an hour',
  languages: ['English', 'Arabic'],
  socialMedia: {
    instagram: '@ahmedhassan_dj',
    soundcloud: 'ahmedhassan',
  },
}
```

### Service Object Structure

```javascript
{
  id: 'svc-001',
  serviceName: 'Wedding DJ Package',
  category: 'DJ',
  description: 'Complete DJ service for weddings...',
  price: { amount: 1500, currency: 'USD' },
  duration: '6 hours',
  status: 'active',
  providerId: 'prov-001',
  bookings: 45,
  rating: 4.9,
}
```

### Event Object Structure

```javascript
{
  id: 'evt-001',
  name: 'Above & Beyond #ABGT500',
  date: '21 September, 2026',
  time: '03:45 PM',
  location: 'Madison Square Garden, NYC',
  description: 'Experience an unforgettable electronic music festival...',
  category: 'Electronic Music',
  price: { startingFrom: 89, originalPrice: 299 },
  isMultiDay: true,
  hasTheaterLayout: true,
  eventDays: [
    { id: 'day1', date: '25 January', dayName: 'Monday', price: '$500' },
    { id: 'day2', date: '26 January', dayName: 'Tuesday', price: '$700' },
  ],
}
```

## Benefits

1. **No Empty Screens**: All screens display meaningful content even without API connectivity
2. **Realistic Data**: Demo data is comprehensive and realistic, matching expected API response structures
3. **Easy Maintenance**: Centralized location makes it easy to update or add new demo data
4. **Flexible Fallback**: Screens gracefully fall back to demo data when APIs fail
5. **Development Friendly**: Enables development and testing without requiring backend services
6. **Type Safety**: Data structures match API response formats for smooth transition to real data

## Future Enhancements

Potential improvements to the demo data system:

1. **Configuration Toggle**: Add a setting to enable/disable demo mode globally
2. **Extended Data**: Add more demo data for additional scenarios
3. **Localization**: Support multiple languages in demo data
4. **Images**: Add placeholder images for providers and services
5. **Dynamic Generation**: Generate some data dynamically for variety
6. **Pagination Support**: Add pagination support for large datasets

## Testing

To verify the demo data implementation:

1. **Disable API connectivity** (or ensure APIs are down)
2. **Navigate through screens**:
   - Provider Browse screen should show 10 providers
   - Provider Services screen should show 10 services
   - Provider Profile details should show provider information
   - Notifications should show 5 notifications
   - Customer Tickets screen should show 2 tickets
3. **Test filtering and search** functionality
4. **Verify no "Failed to load" errors** appear

## Migration to Real APIs

When real APIs become available:

1. The fallback logic will automatically prefer API data over demo data
2. No code changes required - just ensure APIs return data in the expected format
3. Demo data can be kept as a backup for offline scenarios
4. Consider adding a debug toggle to switch between demo and live data

## Conclusion

The demo data system ensures a smooth development experience and prevents empty screens during the development phase. It provides comprehensive, realistic data that matches the expected API structures, making the transition to real APIs seamless.
