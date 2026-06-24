// Comprehensive Test Data for Event Navigation Scenarios
// This file contains all possible combinations of event configurations for testing

export const TEST_EVENTS = {
  // Scenario 1: Multi-day + Theater Layout (Day Selection → SelectTicketScreen)
  multiDayTheater: {
    id: 'multi-day-theater',
    title: 'Above & Beyond #ABGT500 - Multi Day Theater',
    name: 'Above & Beyond #ABGT500 - Multi Day Theater',
    date: '21 September, 2026',
    time: '03:45 PM',
    location: 'Royal Albert Hall, London',
    description: 'Experience an unforgettable 3-day electronic music festival with world-class DJs and stunning visual productions.',
    isMultiDay: true,
    hasTheaterLayout: true,
    eventDays: [
      {
        id: 'day1',
        date: '25 January',
        dayName: 'Monday',
        price: '$500'
      },
      {
        id: 'day2',
        date: '26 January', 
        dayName: 'Tuesday',
        price: '$700'
      },
      {
        id: 'day3',
        date: '27 January',
        dayName: 'Saturday', 
        price: '$700'
      }
    ],
    price: { startingFrom: 500, originalPrice: 800 }
  },

  // Scenario 2: Multi-day + Non-Theater Layout (Day Selection → Ticket Bottom Sheet)
  multiDayNonTheater: {
    id: 'multi-day-non-theater',
    title: 'Open Air Festival - Multi Day',
    name: 'Open Air Festival - Multi Day',
    date: '21 September, 2026',
    time: '03:45 PM', 
    location: 'Hyde Park, London',
    description: '3-day outdoor music festival featuring multiple stages and diverse artist lineups.',
    isMultiDay: true,
    hasTheaterLayout: false,
    eventDays: [
      {
        id: 'day1',
        date: '25 January',
        dayName: 'Friday',
        price: '$400'
      },
      {
        id: 'day2',
        date: '26 January',
        dayName: 'Saturday', 
        price: '$600'
      },
      {
        id: 'day3',
        date: '27 January',
        dayName: 'Sunday',
        price: '$600'
      }
    ],
    ticketTypes: [
      {
        id: 'men',
        name: 'Men',
        price: 400,
        maxAvailable: 15,
        unlimited: false
      },
      {
        id: 'women',
        name: 'Women',
        price: 450,
        maxAvailable: 12,
        unlimited: true
      },
      {
        id: 'couples',
        name: 'Couples',
        price: 800,
        maxAvailable: 8,
        unlimited: false
      }
    ],
    price: { startingFrom: 400 }
  },

  // Scenario 3: Single-day + Theater Layout (Direct to SelectTicketScreen)
  singleDayTheater: {
    id: 'single-day-theater',
    title: 'Classical Concert - Royal Theater',
    name: 'Classical Concert - Royal Theater',
    date: '21 September, 2026',
    time: '07:30 PM',
    location: 'Royal Opera House, London',
    description: 'An evening of classical music performed by the London Symphony Orchestra.',
    isMultiDay: false,
    hasTheaterLayout: true,
    price: { startingFrom: 700, originalPrice: 1200 }
  },

  // Scenario 4: Single-day + Non-Theater Layout (Direct to Ticket Bottom Sheet)
  singleDayNonTheater: {
    id: 'single-day-non-theater',
    title: 'Street Food Festival - Single Day',
    name: 'Street Food Festival - Single Day',
    date: '21 September, 2026',
    time: '11:00 AM',
    location: 'South Bank, London',
    description: 'A vibrant street food festival with cuisines from around the world.',
    isMultiDay: false,
    hasTheaterLayout: false,
    ticketTypes: [
      {
        id: 'men',
        name: 'Men',
        price: 250,
        maxAvailable: 20,
        unlimited: false
      },
      {
        id: 'women',
        name: 'Women',
        price: 200,
        maxAvailable: 25,
        unlimited: true
      },
      {
        id: 'couples',
        name: 'Couples',
        price: 400,
        maxAvailable: 0,
        unlimited: false
      }
    ],
    price: { startingFrom: 200 }
  },

  // Scenario 5: Multi-day + Theater + Complex Pricing
  multiDayTheaterComplex: {
    id: 'multi-day-theater-complex',
    title: 'International Film Festival - Multi Day',
    name: 'International Film Festival - Multi Day',
    date: '21 September, 2026',
    time: '06:00 PM',
    location: 'BFI IMAX, London',
    description: '5-day film festival featuring premieres, retrospectives, and director Q&As.',
    isMultiDay: true,
    hasTheaterLayout: true,
    eventDays: [
      {
        id: 'day1',
        date: '15 March',
        dayName: 'Monday',
        price: '$350'
      },
      {
        id: 'day2',
        date: '16 March',
        dayName: 'Tuesday',
        price: '$350'
      },
      {
        id: 'day3',
        date: '17 March',
        dayName: 'Wednesday',
        price: '$450'
      },
      {
        id: 'day4',
        date: '18 March',
        dayName: 'Thursday',
        price: '$450'
      },
      {
        id: 'day5',
        date: '19 March',
        dayName: 'Friday',
        price: '$550'
      }
    ],
    price: { startingFrom: 350, originalPrice: 750 }
  },

  // Scenario 6: Multi-day + Non-Theater + Sold Out Tickets
  multiDayNonTheaterSoldOut: {
    id: 'multi-day-non-theater-sold-out',
    title: 'Music Festival - Almost Sold Out',
    name: 'Music Festival - Almost Sold Out',
    date: '21 September, 2026',
    time: '02:00 PM',
    location: 'Victoria Park, London',
    description: 'Popular music festival with limited tickets remaining.',
    isMultiDay: true,
    hasTheaterLayout: false,
    eventDays: [
      {
        id: 'day1',
        date: '10 June',
        dayName: 'Saturday',
        price: '$800'
      },
      {
        id: 'day2',
        date: '11 June',
        dayName: 'Sunday',
        price: '$800'
      }
    ],
    ticketTypes: [
      {
        id: 'men',
        name: 'Men',
        price: 800,
        maxAvailable: 2,
        unlimited: false
      },
      {
        id: 'women',
        name: 'Women',
        price: 850,
        maxAvailable: 1,
        unlimited: false
      },
      {
        id: 'couples',
        name: 'Couples',
        price: 1600,
        maxAvailable: 0,
        unlimited: false
      }
    ],
    price: { startingFrom: 800 }
  },

  // Scenario 7: Edge Case - No Days (Multi-day but empty eventDays)
  multiDayNoDays: {
    id: 'multi-day-no-days',
    title: 'Conference - No Days Configured',
    name: 'Conference - No Days Configured',
    date: '21 September, 2026',
    time: '09:00 AM',
    location: 'ExCeL London',
    description: 'Tech conference with missing day configuration (should fallback to normal flow).',
    isMultiDay: true,
    hasTheaterLayout: true,
    eventDays: [], // Empty array - should fallback
    price: { startingFrom: 300 }
  },

  // Scenario 8: Edge Case - No Ticket Types (Non-theater but empty ticketTypes)
  nonTheaterNoTickets: {
    id: 'non-theater-no-tickets',
    title: 'Workshop - No Ticket Types',
    name: 'Workshop - No Ticket Types',
    date: '21 September, 2026',
    time: '10:00 AM',
    location: 'Community Center',
    description: 'Creative workshop with missing ticket types (should use defaults).',
    isMultiDay: false,
    hasTheaterLayout: false,
    ticketTypes: [], // Empty array - should use defaults
    price: { startingFrom: 150 }
  }
};

// Helper function to get a random test event
export const getRandomTestEvent = () => {
  const eventKeys = Object.keys(TEST_EVENTS);
  const randomKey = eventKeys[Math.floor(Math.random() * eventKeys.length)];
  return TEST_EVENTS[randomKey];
};

// Helper function to get all test events as array
export const getAllTestEvents = () => {
  return Object.values(TEST_EVENTS);
};

// Helper function to get events by scenario type
export const getEventsByScenario = (scenario) => {
  switch (scenario) {
    case 'multi-day':
      return Object.values(TEST_EVENTS).filter(event => event.isMultiDay);
    case 'single-day':
      return Object.values(TEST_EVENTS).filter(event => !event.isMultiDay);
    case 'theater':
      return Object.values(TEST_EVENTS).filter(event => event.hasTheaterLayout);
    case 'non-theater':
      return Object.values(TEST_EVENTS).filter(event => !event.hasTheaterLayout);
    case 'edge-cases':
      return [TEST_EVENTS.multiDayNoDays, TEST_EVENTS.nonTheaterNoTickets];
    default:
      return getAllTestEvents();
  }
};

// Scenario descriptions for testing
export const SCENARIO_DESCRIPTIONS = {
  'multi-day-theater': 'Multi-day + Theater: Day selection → Seat selection',
  'multi-day-non-theater': 'Multi-day + Non-theater: Day selection → Ticket selection',
  'single-day-theater': 'Single-day + Theater: Direct to seat selection',
  'single-day-non-theater': 'Single-day + Non-theater: Direct to ticket selection',
  'multi-day-theater-complex': 'Multi-day + Theater: Complex pricing (5 days)',
  'multi-day-non-theater-sold-out': 'Multi-day + Non-theater: Limited availability',
  'multi-day-no-days': 'Edge case: Multi-day flag but no days configured',
  'non-theater-no-tickets': 'Edge case: Non-theater but no ticket types'
};
