/**
 * Centralized Demo Data
 * Comprehensive mock data for when APIs are not available
 * This ensures no screen appears empty during development
 */

// ============================================
// PROVIDERS DEMO DATA
// ============================================

export const DEMO_PROVIDERS = {
  individual: [
    {
      id: 'prov-001',
      name: 'Ahmed Hassan',
      type: 'individual',
      category: 'DJ',
      location: 'Dubai, UAE',
      price: { startingFrom: 500, currency: 'USD' },
      rating: 4.8,
      reviewCount: 124,
      image: null, // Will use placeholder
      description:
        'Professional DJ with 10+ years of experience in electronic music. Specializing in house, techno, and trance.',
      verified: true,
      responseRate: 98,
      responseTime: 'within an hour',
      languages: ['English', 'Arabic'],
      socialMedia: {
        instagram: '@ahmedhassan_dj',
        soundcloud: 'ahmedhassan',
      },
    },
    {
      id: 'prov-002',
      name: 'Sara Al-Mansoori',
      type: 'individual',
      category: 'Singer',
      location: 'Abu Dhabi, UAE',
      price: { startingFrom: 800, currency: 'USD' },
      rating: 4.9,
      reviewCount: 89,
      image: null,
      description:
        'Award-winning vocalist performing Arabic and international hits. Perfect for weddings and corporate events.',
      verified: true,
      responseRate: 100,
      responseTime: 'within an hour',
      languages: ['Arabic', 'English', 'French'],
      socialMedia: {
        instagram: '@saraalmansoori',
        youtube: 'SaraAlMansooriOfficial',
      },
    },
    {
      id: 'prov-003',
      name: 'Omar Khalil',
      type: 'individual',
      category: 'Musician',
      location: 'Cairo, Egypt',
      price: { startingFrom: 350, currency: 'USD' },
      rating: 4.6,
      reviewCount: 67,
      image: null,
      description:
        'Talented oud and guitar player. Specializing in traditional Arabic music and fusion performances.',
      verified: false,
      responseRate: 95,
      responseTime: 'within a few hours',
      languages: ['Arabic', 'English'],
      socialMedia: {
        instagram: '@omarkhalil_music',
      },
    },
    {
      id: 'prov-004',
      name: 'Layla Mahmoud',
      type: 'individual',
      category: 'DJ',
      location: 'Riyadh, Saudi Arabia',
      price: { startingFrom: 600, currency: 'USD' },
      rating: 4.7,
      reviewCount: 156,
      image: null,
      description:
        "One of the region's top female DJs. Known for energetic sets mixing EDM with Middle Eastern beats.",
      verified: true,
      responseRate: 97,
      responseTime: 'within an hour',
      languages: ['Arabic', 'English'],
      socialMedia: {
        instagram: '@laylamahmoud_dj',
        soundcloud: 'laylamahmoud',
      },
    },
  ],
  band: [
    {
      id: 'prov-005',
      name: 'Desert Rose Band',
      type: 'band',
      category: 'Live Band',
      location: 'Dubai, UAE',
      price: { startingFrom: 2000, currency: 'USD' },
      rating: 4.9,
      reviewCount: 203,
      image: null,
      description:
        '7-piece live band specializing in Arabic and international hits. Perfect for large events and celebrations.',
      verified: true,
      responseRate: 100,
      responseTime: 'within an hour',
      languages: ['Arabic', 'English'],
      members: 7,
      socialMedia: {
        instagram: '@desertroseband',
        youtube: 'DesertRoseBandOfficial',
      },
    },
    {
      id: 'prov-006',
      name: 'The Golden Strings',
      type: 'band',
      category: 'Orchestra',
      location: 'Abu Dhabi, UAE',
      price: { startingFrom: 3500, currency: 'USD' },
      rating: 5.0,
      reviewCount: 78,
      image: null,
      description:
        'Professional string orchestra for classical and contemporary performances. 12 talented musicians.',
      verified: true,
      responseRate: 98,
      responseTime: 'within an hour',
      languages: ['Arabic', 'English', 'French'],
      members: 12,
      socialMedia: {
        instagram: '@goldstringsorch',
      },
    },
    {
      id: 'prov-007',
      name: 'Neon Pulse',
      type: 'band',
      category: 'Rock Band',
      location: 'Dubai, UAE',
      price: { startingFrom: 1500, currency: 'USD' },
      rating: 4.7,
      reviewCount: 145,
      image: null,
      description:
        'High-energy rock band covering classic and modern rock hits. 5 members with full sound system.',
      verified: true,
      responseRate: 96,
      responseTime: 'within a few hours',
      languages: ['English', 'Arabic'],
      members: 5,
      socialMedia: {
        instagram: '@neonpulseband',
        soundcloud: 'neonpulse',
      },
    },
  ],
  company: [
    {
      id: 'prov-008',
      name: 'Elite Entertainment Co.',
      type: 'company',
      category: 'Event Production',
      location: 'Dubai, UAE',
      price: { startingFrom: 5000, currency: 'USD' },
      rating: 4.8,
      reviewCount: 312,
      image: null,
      description:
        'Full-service entertainment company providing DJs, live bands, lighting, and sound for events of all sizes.',
      verified: true,
      responseRate: 100,
      responseTime: 'within an hour',
      languages: ['Arabic', 'English', 'Hindi', 'Urdu'],
      employees: 50,
      socialMedia: {
        instagram: '@eliteentertainment',
        website: 'eliteentertainment.ae',
      },
    },
    {
      id: 'prov-009',
      name: 'Arabian Nights Events',
      type: 'company',
      category: 'Event Planning',
      location: 'Abu Dhabi, UAE',
      price: { startingFrom: 8000, currency: 'USD' },
      rating: 4.9,
      reviewCount: 189,
      image: null,
      description:
        'Luxury event planning and entertainment company. Specializing in weddings, corporate events, and private parties.',
      verified: true,
      responseRate: 99,
      responseTime: 'within an hour',
      languages: ['Arabic', 'English', 'French'],
      employees: 35,
      socialMedia: {
        instagram: '@arabiannightsevents',
        website: 'arabiannightsevents.com',
      },
    },
    {
      id: 'prov-010',
      name: 'Sound Wave Productions',
      type: 'company',
      category: 'Audio Production',
      location: 'Dubai, UAE',
      price: { startingFrom: 3000, currency: 'USD' },
      rating: 4.7,
      reviewCount: 267,
      image: null,
      description:
        'Professional audio production and DJ services. State-of-the-art equipment and experienced technicians.',
      verified: true,
      responseRate: 98,
      responseTime: 'within a few hours',
      languages: ['English', 'Arabic'],
      employees: 25,
      socialMedia: {
        instagram: '@soundwaveprod',
        website: 'soundwaveproductions.ae',
      },
    },
  ],
};

// ============================================
// SERVICES DEMO DATA
// ============================================

export const DEMO_SERVICES = [
  {
    id: 'svc-001',
    serviceName: 'Wedding DJ Package',
    category: 'DJ',
    description:
      'Complete DJ service for weddings including consultation, custom playlist, MC services, and professional sound system.',
    price: { amount: 1500, currency: 'USD' },
    duration: '6 hours',
    status: 'active',
    image: null,
    providerId: 'prov-001',
    createdAt: '2024-01-15',
    bookings: 45,
    rating: 4.9,
  },
  {
    id: 'svc-002',
    serviceName: 'Corporate Event Entertainment',
    category: 'Event Production',
    description:
      'Full entertainment package for corporate events including live band, DJ, lighting, and sound.',
    price: { amount: 5000, currency: 'USD' },
    duration: '4 hours',
    status: 'active',
    image: null,
    providerId: 'prov-008',
    createdAt: '2024-02-20',
    bookings: 28,
    rating: 4.8,
  },
  {
    id: 'svc-003',
    serviceName: 'Live Oud Performance',
    category: 'Musician',
    description:
      'Traditional Arabic oud performance for intimate gatherings and cultural events.',
    price: { amount: 500, currency: 'USD' },
    duration: '2 hours',
    status: 'active',
    image: null,
    providerId: 'prov-003',
    createdAt: '2024-03-10',
    bookings: 67,
    rating: 4.7,
  },
  {
    id: 'svc-004',
    serviceName: 'Vocal Performance - Arabic Hits',
    category: 'Singer',
    description:
      'Live vocal performance featuring popular Arabic songs. Perfect for celebrations and special occasions.',
    price: { amount: 1000, currency: 'USD' },
    duration: '3 hours',
    status: 'active',
    image: null,
    providerId: 'prov-002',
    createdAt: '2024-01-25',
    bookings: 52,
    rating: 4.9,
  },
  {
    id: 'svc-005',
    serviceName: 'String Orchestra - Classical Night',
    category: 'Orchestra',
    description:
      '12-piece string orchestra performing classical masterpieces. Ideal for galas and formal events.',
    price: { amount: 4500, currency: 'USD' },
    duration: '2.5 hours',
    status: 'active',
    image: null,
    providerId: 'prov-006',
    createdAt: '2024-02-05',
    bookings: 15,
    rating: 5.0,
  },
  {
    id: 'svc-006',
    serviceName: 'EDM DJ - Club Night',
    category: 'DJ',
    description:
      'High-energy EDM DJ set for clubs and parties. Includes professional sound and lighting.',
    price: { amount: 800, currency: 'USD' },
    duration: '4 hours',
    status: 'inactive',
    image: null,
    providerId: 'prov-004',
    createdAt: '2024-03-01',
    bookings: 89,
    rating: 4.8,
  },
  {
    id: 'svc-007',
    serviceName: 'Rock Band Live Performance',
    category: 'Rock Band',
    description:
      '5-piece rock band covering classic and modern rock hits. Full sound system included.',
    price: { amount: 2000, currency: 'USD' },
    duration: '3 hours',
    status: 'active',
    image: null,
    providerId: 'prov-007',
    createdAt: '2024-01-30',
    bookings: 34,
    rating: 4.7,
  },
  {
    id: 'svc-008',
    serviceName: 'Luxury Wedding Package',
    category: 'Event Planning',
    description:
      'Complete wedding entertainment solution including planning, multiple performers, and production.',
    price: { amount: 15000, currency: 'USD' },
    duration: 'Full day',
    status: 'active',
    image: null,
    providerId: 'prov-009',
    createdAt: '2024-02-15',
    bookings: 12,
    rating: 5.0,
  },
  {
    id: 'svc-009',
    serviceName: 'Sound System Rental',
    category: 'Audio Production',
    description:
      'Professional sound system rental with technician. Suitable for events up to 500 people.',
    price: { amount: 1200, currency: 'USD' },
    duration: '8 hours',
    status: 'active',
    image: null,
    providerId: 'prov-010',
    createdAt: '2024-03-05',
    bookings: 156,
    rating: 4.6,
  },
  {
    id: 'svc-010',
    serviceName: 'Acoustic Duo - Cocktail Hour',
    category: 'Live Band',
    description:
      'Elegant acoustic duo perfect for cocktail hours and intimate gatherings.',
    price: { amount: 600, currency: 'USD' },
    duration: '2 hours',
    status: 'inactive',
    image: null,
    providerId: 'prov-005',
    createdAt: '2024-01-20',
    bookings: 78,
    rating: 4.8,
  },
];

// ============================================
// EVENTS DEMO DATA (Extends testEvents.js)
// ============================================

export const DEMO_EVENTS = [
  {
    id: 'evt-001',
    name: 'Above & Beyond #ABGT500',
    title: 'Above & Beyond #ABGT500',
    date: '21 September, 2026',
    time: '03:45 PM',
    location: 'Madison Square Garden, NYC',
    description:
      'Experience an unforgettable electronic music festival with world-class DJs and stunning visual productions.',
    category: 'Electronic Music',
    price: { startingFrom: 89, originalPrice: 299 },
    image: null,
    isMultiDay: true,
    hasTheaterLayout: true,
    eventDays: [
      { id: 'day1', date: '25 January', dayName: 'Monday', price: '$500' },
      { id: 'day2', date: '26 January', dayName: 'Tuesday', price: '$700' },
      { id: 'day3', date: '27 January', dayName: 'Saturday', price: '$700' },
    ],
  },
  {
    id: 'evt-002',
    name: 'Armin van Buuren #ArminOnly',
    title: 'Armin van Buuren #ArminOnly',
    date: '15 October, 2026',
    time: '08:00 PM',
    location: 'Ziggo Dome, Amsterdam',
    description:
      'The legendary Armin van Buuren presents a spectacular solo show.',
    category: 'Trance',
    price: { startingFrom: 195 },
    image: null,
    isMultiDay: false,
    hasTheaterLayout: false,
    ticketTypes: [
      {
        id: 'men',
        name: 'Men',
        price: 195,
        maxAvailable: 100,
        unlimited: false,
      },
      {
        id: 'women',
        name: 'Women',
        price: 175,
        maxAvailable: 80,
        unlimited: false,
      },
      {
        id: 'vip',
        name: 'VIP',
        price: 350,
        maxAvailable: 20,
        unlimited: false,
      },
    ],
  },
  {
    id: 'evt-003',
    name: 'Deadmau5 #CubeV3',
    title: 'Deadmau5 #CubeV3',
    date: '5 November, 2026',
    time: '09:00 PM',
    location: 'O2 Arena, London',
    description:
      'Deadmau5 brings his iconic cube show to London for one night only.',
    category: 'Progressive House',
    price: { startingFrom: 75, originalPrice: 225 },
    image: null,
    isMultiDay: false,
    hasTheaterLayout: true,
  },
  {
    id: 'evt-004',
    name: 'Amelie Lens Live',
    title: 'Amelie Lens Live',
    date: '21 September, 2026',
    time: '11:00 PM',
    location: 'Berghain, Berlin',
    description:
      'Experience the hypnotic beats of Amelie Lens in the legendary Berghain.',
    category: 'Techno',
    price: { startingFrom: 45, originalPrice: 65 },
    image: null,
    isMultiDay: false,
    hasTheaterLayout: false,
    ticketTypes: [
      {
        id: 'general',
        name: 'General Admission',
        price: 45,
        maxAvailable: 500,
        unlimited: false,
      },
      { id: 'vip', name: 'VIP', price: 85, maxAvailable: 50, unlimited: false },
    ],
  },
  {
    id: 'evt-005',
    name: 'Carl Cox - House Legend',
    title: 'Carl Cox - House Legend',
    date: '28 September, 2026',
    time: '10:00 PM',
    location: 'Space Ibiza',
    description:
      'The legend of house music returns for an unforgettable night.',
    category: 'House',
    price: { startingFrom: 55 },
    image: null,
    isMultiDay: false,
    hasTheaterLayout: false,
  },
  {
    id: 'evt-006',
    name: 'Open Air Festival',
    title: 'Open Air Festival - 3 Days',
    date: '10-12 June, 2026',
    time: '02:00 PM',
    location: 'Hyde Park, London',
    description:
      '3-day outdoor music festival featuring multiple stages and diverse artist lineups.',
    category: 'Festival',
    price: { startingFrom: 400 },
    image: null,
    isMultiDay: true,
    hasTheaterLayout: false,
    eventDays: [
      { id: 'day1', date: '10 June', dayName: 'Friday', price: '$400' },
      { id: 'day2', date: '11 June', dayName: 'Saturday', price: '$600' },
      { id: 'day3', date: '12 June', dayName: 'Sunday', price: '$600' },
    ],
    ticketTypes: [
      {
        id: 'men',
        name: 'Men',
        price: 400,
        maxAvailable: 1000,
        unlimited: false,
      },
      {
        id: 'women',
        name: 'Women',
        price: 350,
        maxAvailable: 800,
        unlimited: false,
      },
      {
        id: 'vip',
        name: 'VIP',
        price: 800,
        maxAvailable: 100,
        unlimited: false,
      },
    ],
  },
];

// ============================================
// USER PROFILES DEMO DATA
// ============================================

export const DEMO_USER_PROFILES = {
  customer: {
    id: 'user-cust-001',
    firstName: 'Mohammad',
    lastName: 'Abdullah',
    email: 'mohammad.abdullah@email.com',
    phone: '+971 50 123 4567',
    country: 'UAE',
    city: 'Dubai',
    profileImage: null,
    createdAt: '2024-01-01',
    preferences: {
      language: 'en',
      notifications: true,
      newsletter: true,
    },
  },
  provider: {
    id: 'user-prov-001',
    firstName: 'Ahmed',
    lastName: 'Hassan',
    email: 'ahmed.hassan@email.com',
    phone: '+971 50 987 6543',
    country: 'UAE',
    city: 'Dubai',
    profileImage: null,
    providerId: 'prov-001',
    createdAt: '2023-06-15',
    preferences: {
      language: 'en',
      notifications: true,
      newsletter: true,
    },
  },
};

// ============================================
// NOTIFICATIONS DEMO DATA
// ============================================

export const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-001',
    type: 'order',
    title: 'New Booking Request',
    message:
      'You have a new booking request for Wedding DJ Package on 15th March.',
    timestamp: '2024-03-10T10:30:00Z',
    read: false,
    actionUrl: '/orders/123',
  },
  {
    id: 'notif-002',
    type: 'message',
    title: 'New Message',
    message: 'Sara Al-Mansoori sent you a message about your upcoming event.',
    timestamp: '2024-03-09T15:45:00Z',
    read: false,
    actionUrl: '/messages/456',
  },
  {
    id: 'notif-003',
    type: 'promotion',
    title: 'Special Offer',
    message: 'Get 20% off on your next booking. Use code SPRING20.',
    timestamp: '2024-03-08T09:00:00Z',
    read: true,
    actionUrl: '/promotions',
  },
  {
    id: 'notif-004',
    type: 'reminder',
    title: 'Event Reminder',
    message:
      'Your event "Corporate Gala" is scheduled for tomorrow at 7:00 PM.',
    timestamp: '2024-03-07T18:00:00Z',
    read: true,
    actionUrl: '/events/789',
  },
  {
    id: 'notif-005',
    type: 'system',
    title: 'Profile Update',
    message: 'Your profile has been successfully updated.',
    timestamp: '2024-03-06T12:00:00Z',
    read: true,
    actionUrl: '/profile',
  },
];

// ============================================
// REVIEWS DEMO DATA
// ============================================

export const DEMO_REVIEWS = {
  'prov-001': [
    {
      id: 'rev-001',
      providerId: 'prov-001',
      userId: 'user-cust-001',
      userName: 'Fatima Al-Zaabi',
      rating: 5,
      comment:
        'Ahmed was absolutely amazing! He made our wedding reception unforgettable. Highly recommended!',
      date: '2024-02-20',
      serviceId: 'svc-001',
    },
    {
      id: 'rev-002',
      providerId: 'prov-001',
      userId: 'user-cust-002',
      userName: 'Khalid Al-Mazroui',
      rating: 5,
      comment:
        'Professional, punctual, and incredibly talented. The music selection was perfect.',
      date: '2024-01-15',
      serviceId: 'svc-001',
    },
    {
      id: 'rev-003',
      providerId: 'prov-001',
      userId: 'user-cust-003',
      userName: 'Mariam Hassan',
      rating: 4,
      comment: 'Great DJ, very responsive to requests. Would book again.',
      date: '2023-12-10',
      serviceId: 'svc-001',
    },
  ],
  'prov-002': [
    {
      id: 'rev-004',
      providerId: 'prov-002',
      userId: 'user-cust-004',
      userName: 'Abdullah Rahman',
      rating: 5,
      comment:
        "Sara's voice is absolutely breathtaking. She made our event truly special.",
      date: '2024-03-01',
      serviceId: 'svc-004',
    },
  ],
};

// ============================================
// ORDERS/BOOKINGS DEMO DATA
// ============================================

export const DEMO_ORDERS = [
  {
    id: 'order-001',
    userId: 'user-cust-001',
    providerId: 'prov-001',
    serviceId: 'svc-001',
    eventName: 'Ahmed & Fatima Wedding',
    eventDate: '2024-03-15',
    eventTime: '19:00',
    location: 'Grand Ballroom, Dubai',
    status: 'confirmed',
    totalAmount: 1500,
    currency: 'USD',
    createdAt: '2024-02-20T10:30:00Z',
    notes: 'Please include Arabic songs in the playlist.',
  },
  {
    id: 'order-002',
    userId: 'user-cust-001',
    providerId: 'prov-008',
    serviceId: 'svc-002',
    eventName: 'Tech Corp Annual Gala',
    eventDate: '2024-04-20',
    eventTime: '18:00',
    location: 'Convention Center, Abu Dhabi',
    status: 'pending',
    totalAmount: 5000,
    currency: 'USD',
    createdAt: '2024-03-05T14:00:00Z',
    notes: 'Corporate event, formal atmosphere required.',
  },
];

// ============================================
// SERVICE CATEGORIES DEMO DATA
// ============================================

export const DEMO_SERVICE_CATEGORIES = [
  { id: 'cat-001', name: 'DJ', count: 45 },
  { id: 'cat-002', name: 'Singer', count: 32 },
  { id: 'cat-003', name: 'Musician', count: 28 },
  { id: 'cat-004', name: 'Live Band', count: 18 },
  { id: 'cat-005', name: 'Orchestra', count: 8 },
  { id: 'cat-006', name: 'Rock Band', count: 12 },
  { id: 'cat-007', name: 'Event Production', count: 25 },
  { id: 'cat-008', name: 'Event Planning', count: 15 },
  { id: 'cat-009', name: 'Audio Production', count: 20 },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get all providers as a flat array
 */
export const getAllProviders = () => {
  return [
    ...DEMO_PROVIDERS.individual,
    ...DEMO_PROVIDERS.band,
    ...DEMO_PROVIDERS.company,
  ];
};

/**
 * Get providers by type
 */
export const getProvidersByType = type => {
  return DEMO_PROVIDERS[type] || [];
};

/**
 * Get provider by ID
 */
export const getProviderById = id => {
  const allProviders = getAllProviders();
  return allProviders.find(p => p.id === id);
};

/**
 * Get services by category
 */
export const getServicesByCategory = category => {
  if (!category) return DEMO_SERVICES;
  return DEMO_SERVICES.filter(s => s.category === category);
};

/**
 * Get services by status
 */
export const getServicesByStatus = status => {
  if (!status) return DEMO_SERVICES;
  return DEMO_SERVICES.filter(s => s.status === status);
};

/**
 * Get service by ID
 */
export const getServiceById = id => {
  return DEMO_SERVICES.find(s => s.id === id);
};

/**
 * Get events
 */
export const getAllEvents = () => {
  return DEMO_EVENTS;
};

/**
 * Get event by ID
 */
export const getEventById = id => {
  return DEMO_EVENTS.find(e => e.id === id);
};

/**
 * Get notifications
 */
export const getNotifications = () => {
  return DEMO_NOTIFICATIONS;
};

/**
 * Get reviews for a provider
 */
export const getReviewsForProvider = providerId => {
  return DEMO_REVIEWS[providerId] || [];
};

/**
 * Get orders for a user
 */
export const getOrdersForUser = userId => {
  return DEMO_ORDERS.filter(o => o.userId === userId);
};

/**
 * Search providers
 */
export const searchProviders = query => {
  const lowerQuery = query.toLowerCase();
  return getAllProviders().filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.location.toLowerCase().includes(lowerQuery),
  );
};

/**
 * Search services
 */
export const searchServices = query => {
  const lowerQuery = query.toLowerCase();
  return DEMO_SERVICES.filter(
    s =>
      s.serviceName.toLowerCase().includes(lowerQuery) ||
      s.category.toLowerCase().includes(lowerQuery) ||
      s.description.toLowerCase().includes(lowerQuery),
  );
};

/**
 * Check if demo mode is enabled
 * Can be configured via environment variable or manually set
 */
export const isDemoModeEnabled = () => {
  // Check for environment variable or return true for development
  return process.env.REACT_APP_DEMO_MODE !== 'false';
};

// ============================================
// CUSTOMER-SPECIFIC HELPER FUNCTIONS
// ============================================

/**
 * Get carousel events (first 3 events for home screen)
 */
export const getCarouselEvents = () => {
  return DEMO_EVENTS.slice(0, 3).map(event => ({
    id: event.id,
    date: event.date,
    title: event.title,
    image: null, // Will use placeholder
    location: event.location,
    price: event.price,
    category: event.category,
  }));
};

/**
 * Get featured events (next 3 events for home screen)
 */
export const getFeaturedEventsForCustomer = () => {
  return DEMO_EVENTS.slice(2, 5).map(event => ({
    id: event.id,
    name: event.title || event.name,
    date: event.date,
    image: null, // Will use placeholder
    location: event.location,
    price: event.price,
    category: event.category,
    isFavorite: false,
    description: event.description,
  }));
};

/**
 * Get music services for customer (first 3 services)
 */
export const getCustomerServices = () => {
  return DEMO_SERVICES.slice(0, 3).map(service => ({
    id: service.id,
    name: service.serviceName,
    date: '15 october, 2022', // Mock date for display
    image: null, // Will use placeholder
    location: 'Dubai, UAE', // Mock location
    price: service.price,
    category: service.category,
    isFavorite: false,
    description: service.description,
  }));
};

/**
 * Get customer orders formatted as tickets
 */
export const getCustomerTickets = () => {
  return DEMO_ORDERS.map(order => ({
    id: order.id,
    title: order.eventName,
    date: `${order.eventDate} | ${order.eventTime}`,
    image: null, // Will use placeholder
    location: order.location,
    status: order.status,
    amount: order.totalAmount,
    currency: order.currency,
  }));
};

/**
 * Transform API/demo event to HomeScreen carousel format
 */
export const transformToCarouselFormat = event => ({
  id: event.id,
  date: event.date,
  title: event.title || event.name,
  image: null, // Will use placeholder in component
  location: event.location,
  price: event.price,
  category: event.category,
});

/**
 * Transform API/demo event to Card format
 */
export const transformToCardFormat = event => ({
  id: event.id,
  name: event.title || event.name,
  date: event.date,
  image: null, // Will use placeholder in component
  location: event.location,
  price: event.price,
  category: event.category,
  isFavorite: event.isFavorite || false,
  description: event.description,
});

// Default export with all data
export default {
  providers: DEMO_PROVIDERS,
  services: DEMO_SERVICES,
  events: DEMO_EVENTS,
  userProfiles: DEMO_USER_PROFILES,
  notifications: DEMO_NOTIFICATIONS,
  reviews: DEMO_REVIEWS,
  orders: DEMO_ORDERS,
  serviceCategories: DEMO_SERVICE_CATEGORIES,
  // Helper functions
  getAllProviders,
  getProvidersByType,
  getProviderById,
  getServicesByCategory,
  getServicesByStatus,
  getServiceById,
  getAllEvents,
  getEventById,
  getNotifications,
  getReviewsForProvider,
  getOrdersForUser,
  searchProviders,
  searchServices,
  isDemoModeEnabled,
};
