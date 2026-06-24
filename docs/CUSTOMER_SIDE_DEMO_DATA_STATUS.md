# Customer Side Demo Data Status

## ✅ Complete - All Customer Screens Now Use Centralized Demo Data (Aligned with Provider Side)

> **Last Updated:** April 2026
> **Change:** Refactored all customer screens to use centralized `demoData.js` with API fallback pattern (same as provider side)

---

## Implementation Summary

All customer screens now follow the **same centralized approach as provider screens**:

1. ✅ **API hooks** using RTK Query (`src/features/customer/customerApi.js`)
2. ✅ **Fallback to centralized demo data** when APIs are unavailable
3. ✅ **Single source of truth** (`src/data/demoData.js`)

---

### Screens Updated:

#### 1. **HomeScreen** (`src/screens/Customer/Home/HomeScreen.js`)

| Aspect          | Before                                             | After                                                                            |
| --------------- | -------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Data Source** | 🔴 Inline hardcoded (3 arrays)                     | 🟢 Centralized from `demoData.js`                                                |
| **Pattern**     | Local constants only                               | API → Demo fallback                                                              |
| **API Hook**    | None                                               | `useGetEventsQuery`, `useGetServicesQuery`                                       |
| **Demo Data**   | Local `carouselData`, `featuredEvents`, `services` | `getCarouselEvents()`, `getFeaturedEventsForCustomer()`, `getCustomerServices()` |

**Code Pattern:**

```javascript
// Use API data if available, otherwise fall back to demo data
const baseEvents = eventsResponse?.data?.length > 0
  ? eventsResponse.data.map(event => ({ ... }))
  : getCarouselEvents().map(event => ({ ... }));
```

---

#### 2. **SearchScreen** (`src/screens/Customer/Search/SearchScreen.js`)

| Aspect          | Before                         | After                                       |
| --------------- | ------------------------------ | ------------------------------------------- |
| **Data Source** | 🟢 Already using `demoData.js` | 🟢 Now with API fallback                    |
| **Pattern**     | Static import only             | API → Demo fallback with `useSearchQuery`   |
| **API Hook**    | None                           | `useSearchQuery` (skips if query < 2 chars) |

**Code Pattern:**

```javascript
const { data: searchResponse, isLoading } = useSearchQuery(searchQuery, {
  skip: searchQuery.length < 2,
});

const mixedResults = searchResponse?.data?.length > 0
  ? searchResponse.data.map(item => ({ ... }))
  : demoMixedResults.map(item => ({ ... }));
```

---

#### 3. **TicketScreen** (`src/screens/Customer/Tickets/TicketScreen.js`)

| Aspect          | Before                         | After                                  |
| --------------- | ------------------------------ | -------------------------------------- |
| **Data Source** | 🟢 Already using `demoData.js` | 🟢 Now with API fallback               |
| **Pattern**     | Static import and map          | API → Demo fallback with React.useMemo |
| **API Hook**    | None                           | `useGetOrdersQuery`                    |
| **Demo Data**   | `DEMO_ORDERS`                  | `getCustomerTickets()`                 |

**Code Pattern:**

```javascript
const { data: ordersResponse, isLoading } = useGetOrdersQuery({}, { skip: false });

const ticketsData = React.useMemo(() => {
  const baseOrders = ordersResponse?.data?.length > 0
    ? ordersResponse.data
    : getCustomerTickets();
  return baseOrders.map(order => ({ ... }));
}, [ordersResponse]);
```

---

## Architecture Overview

### Before (Mixed Approach):

```
Customer Side:
├── HomeScreen ──────── [INLINE hardcoded data]
├── SearchScreen ────── [demoData.js]
└── TicketScreen ────── [demoData.js]

Provider Side:
├── BrowseScreen ────── [demoData.js + API fallback]
├── ServicesScreen ──── [demoData.js + API fallback]
└── ProfileDetails ──── [demoData.js + API fallback]
```

### After (Aligned Approach):

```
Customer Side:
├── HomeScreen ──────── [demoData.js + API fallback] ✅
├── SearchScreen ────── [demoData.js + API fallback] ✅
└── TicketScreen ────── [demoData.js + API fallback] ✅

Provider Side:
├── BrowseScreen ────── [demoData.js + API fallback]
├── ServicesScreen ──── [demoData.js + API fallback]
└── ProfileDetails ──── [demoData.js + API fallback]
```

---

## Files Created/Modified

### New Files:

1. **`src/features/customer/customerApi.js`**
   - RTK Query endpoints for customer operations
   - Hooks: `useGetEventsQuery`, `useGetServicesQuery`, `useGetOrdersQuery`, `useSearchQuery`, `useGetNotificationsQuery`, etc.

### Modified Files:

1. **`src/store/api/baseApi.js`**

   - Added `'Event'` and `'Order'` to `tagTypes`

2. **`src/data/demoData.js`**

   - Added customer-specific helper functions:
     - `getCarouselEvents()` - Get first 3 events for carousel
     - `getFeaturedEventsForCustomer()` - Get featured events
     - `getCustomerServices()` - Get services for home screen
     - `getCustomerTickets()` - Get orders formatted for tickets
     - `transformToCarouselFormat()` - Transform data for carousel
     - `transformToCardFormat()` - Transform data for cards

3. **`src/screens/Customer/Home/HomeScreen.js`**

   - Refactored from inline hardcoded data
   - Now uses `useGetEventsQuery` and `useGetServicesQuery`
   - Falls back to demo data when APIs are unavailable

4. **`src/screens/Customer/Search/SearchScreen.js`**

   - Added `useSearchQuery` hook
   - Implements API fallback pattern

5. **`src/screens/Customer/Tickets/TicketScreen.js`**
   - Added `useGetOrdersQuery` hook
   - Uses `React.useMemo` for ticket data transformation
   - Implements API fallback pattern

---

## Benefits

✅ **Consistency:** Customer and provider sides use the same pattern
✅ **Maintainability:** All mock data in one place (`demoData.js`)
✅ **API-Ready:** Screens already have the fallback pattern built-in
✅ **No Empty States:** Demo data ensures screens always show content
✅ **Easy Testing:** Full customer flows work without backend
✅ **Clean Code:** Removed inline data duplication

---

## Migration to Real APIs

When real APIs become available:

1. Customer screens will automatically use API data (no code changes needed)
2. Demo data acts as fallback for offline scenarios
3. The fallback logic ensures no empty screens during API downtime

---

## Data Flow Diagram

```
┌─────────────────────────────────────────┐
│           Customer Screens              │
├─────────┬───────────┬─────────────────┤
│ Home    │ Search    │ Tickets         │
│ Screen  │ Screen    │ Screen          │
└────┬────┴─────┬─────┴────┬────────────┘
     │          │          │
     ▼          ▼          ▼
┌─────────────────────────────────────────┐
│      RTK Query (API Calls)              │
│  ┌───────────────────────────────────┐ │
│  │ useGetEventsQuery()               │ │
│  │ useGetServicesQuery()             │ │
│  │ useGetOrdersQuery()               │ │
│  │ useSearchQuery()                  │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
     │          │          │
     ▼          ▼          ▼
┌─────────────────────────────────────────┐
│      API Response?                      │
│  ┌───────────────────────────────────┐ │
│  │ YES: Use API data               │ │
│  │ NO: Fallback to demo data       │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
     │          │          │
     ▼          ▼          ▼
┌─────────────────────────────────────────┐
│      Centralized Demo Data              │
│     (src/data/demoData.js)              │
│  ┌───────────────────────────────────┐ │
│  │ getCarouselEvents()             │ │
│  │ getFeaturedEventsForCustomer()  │ │
│  │ getCustomerServices()           │ │
│  │ getCustomerTickets()            │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

---

## Status: ✅ COMPLETE

All customer screens now follow the same centralized demo data architecture as provider screens.
