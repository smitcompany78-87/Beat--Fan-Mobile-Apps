// Test Examples for EventDetailScreen Conditional Navigation
// This file demonstrates how to configure events for different scenarios

// Scenario 1: Multi-day event with theater layout
export const multiDayEventExample = {
  title: "Above & Beyond #ABGT500",
  isMultiDay: true,
  hasTheaterLayout: true,
  eventDays: [
    {
      id: 'day1',
      date: "25 January",
      dayName: "Monday",
      price: "$500"
    },
    {
      id: 'day2', 
      date: "25 January",
      dayName: "Tuesday",
      price: "$700"
    },
    {
      id: 'day3',
      date: "25 January", 
      dayName: "Saturday",
      price: "$700"
    }
  ],
  price: { startingFrom: 500 }
};

// Scenario 2: Single-day event with theater layout (normal flow)
export const theaterEventExample = {
  title: "Live Concert at Royal Theater",
  isMultiDay: false,
  hasTheaterLayout: true,
  price: { startingFrom: 700 }
};

// Scenario 3: Single-day event without theater layout (shows ticket bottom sheet)
export const nonTheaterEventExample = {
  title: "Open Air Festival",
  isMultiDay: false,
  hasTheaterLayout: false,
  ticketTypes: [
    {
      id: 'men',
      name: 'Men',
      price: 700,
      maxAvailable: 9,
      unlimited: false,
    },
    {
      id: 'women',
      name: 'Women', 
      price: 800,
      maxAvailable: 8,
      unlimited: true,
    },
    {
      id: 'couples',
      name: 'Couples',
      price: 800,
      maxAvailable: 0,
      unlimited: false,
    }
  ],
  price: { startingFrom: 700 }
};

// Usage in navigation:
// navigation.navigate('EventDetail', { event: multiDayEventExample });
// navigation.navigate('EventDetail', { event: theaterEventExample });
// navigation.navigate('EventDetail', { event: nonTheaterEventExample });
