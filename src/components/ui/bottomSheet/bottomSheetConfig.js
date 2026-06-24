/**
 * Bottom Sheet Configuration
 * Configuration objects for different bottom sheet types
 */

// Bottom sheet types
export const BOTTOM_SHEET_TYPES = {
  FILTER: 'filter',
  SEARCH: 'search',
  LANGUAGE: 'language',
  CONTACT: 'contact',
  SOCIAL_MEDIA: 'socialMedia',
  SELECT_DAY: 'selectDay',
  SELECT_TICKET: 'selectTicket',
  WRITE_REVIEW: 'writeReview',
};

// Filter scenarios
export const FILTER_SCENARIOS = {
  PROVIDER_FILTER: 'provider_filter', // For browse screen - activity, instrument, location
  SERVICE_FILTER: 'service_filter', // For services screen - category, status
  INSTRUMENTS: 'instruments', // For instrument selection toggle list
  LOCATION: 'location', // For location-only filter
};

// Configuration for each bottom sheet type
export const BOTTOM_SHEET_CONFIGS = {
  [BOTTOM_SHEET_TYPES.FILTER]: {
    showHeader: true,
    headerTitle: 'Filter',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'centered',
  },
  [BOTTOM_SHEET_TYPES.SEARCH]: {
    showHeader: true,
    headerTitle: 'Search',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'with-back',
  },
  [BOTTOM_SHEET_TYPES.LANGUAGE]: {
    showHeader: false, // LanguageContent has its own header
    headerTitle: '',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'default',
  },
  [BOTTOM_SHEET_TYPES.CONTACT]: {
    showHeader: false, // ContactContent has its own header
    headerTitle: '',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'default',
  },
  [BOTTOM_SHEET_TYPES.SOCIAL_MEDIA]: {
    showHeader: false, // SocialMediaContent has its own header
    headerTitle: '',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'default',
  },
  [BOTTOM_SHEET_TYPES.SELECT_DAY]: {
    showHeader: true,
    headerTitle: 'Select Day',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'default',
  },
  [BOTTOM_SHEET_TYPES.SELECT_TICKET]: {
    showHeader: true,
    headerTitle: 'Select Ticket',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'default',
  },
  [BOTTOM_SHEET_TYPES.WRITE_REVIEW]: {
    showHeader: true,
    headerTitle: 'Write Review',
    showCloseButton: false,
    enablePanGesture: false,
    enableDynamicSizing: true,
    headerVariant: 'with-back',
  },
};

// Filter configurations
export const FILTER_CONFIGS = {
  [FILTER_SCENARIOS.LOCATION]: {
    title: 'Location Filter',
    applyText: 'Apply Location',
  },
  [FILTER_SCENARIOS.INSTRUMENTS]: {
    title: 'Instrument Filter',
    applyText: 'Apply Instruments',
  },
  [FILTER_SCENARIOS.SERVICE]: {
    title: 'Service Filter',
    applyText: 'Apply Filters',
  },
};
