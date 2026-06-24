/**
 * Customer API
 * RTK Query endpoints for customer operations using endpoint injection
 */

import { baseApi } from '../../store/api/baseApi';

// Inject endpoints into baseApi
export const customerApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    // Get events for customer home/carousel
    getEvents: builder.query({
      query: () => ({
        url: '/customer/events',
        method: 'GET',
      }),
      providesTags: ['Event'],
    }),

    // Get all customer events (home bootstrap)
    getAllEvents: builder.query({
      query: () => ({
        url: '/customer/events/all',
        method: 'GET',
      }),
      providesTags: ['Event'],
    }),

    // Get featured events
    getFeaturedEvents: builder.query({
      query: () => ({
        url: '/customer/events/featured',
        method: 'GET',
      }),
      providesTags: ['Event'],
    }),

    // Get services for customer view
    getCustomerServices: builder.query({
      query: (params = {}) => ({
        url: '/customer/services',
        method: 'GET',
        params,
      }),
      providesTags: ['Service'],
    }),

    // Get all customer services (home bootstrap)
    getAllServices: builder.query({
      query: (params = {}) => ({
        url: '/customer/services/all',
        method: 'GET',
        params,
      }),
      providesTags: ['Service'],
    }),

    // Get single provider service for customer (same backend path as provider)
    getServiceByIdCustomer: builder.query({
      query: id => ({
        url: `/provider/service/${id}`,
        method: 'GET',
        params: { customer: 'customer' },
      }),
      providesTags: (result, error, id) => [{ type: 'Service', id }],
    }),

    // Toggle favorite service (POST to add, DELETE to remove)
    toggleFavoriteService: builder.mutation({
      query: ({ serviceId, remove = false }) => ({
        url: `/customer/favorites/services/${serviceId}`,
        method: remove ? 'DELETE' : 'POST',
      }),
      invalidatesTags: ['Service', 'User', 'Booking'],
    }),

    // Add rating/review for a service
    addServiceRating: builder.mutation({
      query: ({ serviceId, ...rating }) => ({
        url: `/services/${serviceId}/ratings`,
        method: 'POST',
        body: rating,
      }),
      invalidatesTags: (result, error, { serviceId }) => [
        { type: 'Service', id: serviceId },
        'Review',
      ],
    }),

    // Add review for a provider service from customer detail screen
    addProviderServiceReview: builder.mutation({
      query: body => ({
        url: '/customer/provider-service/review/add',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Service', 'Review'],
    }),

    // Get customer's orders/tickets
    getOrders: builder.query({
      query: () => ({
        url: '/customer/orders',
        method: 'GET',
      }),
      providesTags: ['Booking', 'Order'],
    }),

    // Create a new order/booking (generic)
    createOrder: builder.mutation({
      query: orderData => ({
        url: '/customer/orders',
        method: 'POST',
        body: orderData,
      }),
      invalidatesTags: ['Booking', 'Order'],
    }),

    // Reserve seats for theatre events (holds seats temporarily)
    reserveSeats: builder.mutation({
      query: ({ eventId, ...body }) => ({
        url: `/events/${eventId}/reserve`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Event', 'Booking'],
    }),

    // Book theatre seats (finalize booking)
    bookSeatsTheatre: builder.mutation({
      query: ({ eventId, ...body }) => ({
        url: `/events/${eventId}/book`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Event', 'Booking', 'Order'],
    }),

    // Book open seats (non-seat specific)
    bookOpenSeats: builder.mutation({
      query: ({ eventId, ...body }) => ({
        url: `/events/${eventId}/book/open`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Event', 'Booking', 'Order'],
    }),

    // Get upcoming ticket list for customer
    getUpcomingTicketList: builder.query({
      query: () => ({
        url: '/customer/tickets/upcoming',
        method: 'GET',
      }),
      providesTags: ['Booking', 'Ticket'],
    }),

    // Get event tickets (publicly available ticket list for event)
    getEventTickets: builder.query({
      query: eventId => ({
        url: `/events/${eventId}/tickets`,
        method: 'GET',
      }),
      providesTags: ['Event', 'Ticket'],
    }),

    // Download ticket (returns blob) - DEPRECATED: Use new downloadTicket endpoint
    downloadTicketDeprecated: builder.query({
      query: ticketId => ({
        url: `/tickets/${ticketId}/download`,
        method: 'GET',
        // tell fetchBaseQuery to return a blob so callers can download
        responseHandler: 'blob',
      }),
      // Do not cache large binary blobs for long; tags still useful
      providesTags: ['Ticket'],
    }),

    // Toggle favorite event (POST to add, DELETE to remove)
    toggleFavoriteEvent: builder.mutation({
      query: ({ eventId, remove = false }) => ({
        url: `/customer/favorites/events/${eventId}`,
        method: remove ? 'DELETE' : 'POST',
      }),
      invalidatesTags: ['Event', 'User'],
    }),

    // Get all favorite services for customer
    getAllFavoriteServices: builder.query({
      query: () => ({
        url: '/customer/favorites/services',
        method: 'GET',
      }),
      providesTags: ['Service', 'User'],
    }),

    // Get all favorite events for customer
    getAllFavoriteEvents: builder.query({
      query: () => ({
        url: '/customer/favorites/events',
        method: 'GET',
      }),
      providesTags: ['Event', 'User'],
    }),

    // Get all bookings for customer
    getAllBookings: builder.query({
      query: () => ({
        url: '/customer/bookings',
        method: 'GET',
      }),
      providesTags: ['Booking'],
    }),

    // Get customer notifications
    getNotifications: builder.query({
      query: () => ({
        url: '/customer/notifications',
        method: 'GET',
      }),
      providesTags: ['Notification'],
    }),

    // Mark notification as read
    markNotificationRead: builder.mutation({
      query: id => ({
        url: `/customer/notifications/${id}/read`,
        method: 'PUT',
      }),
      invalidatesTags: ['Notification'],
    }),

    // Get upcoming tickets for customer
    getUpcomingTickets: builder.query({
      query: () => ({
        url: '/ticket/upcoming/all',
        method: 'GET',
      }),
      providesTags: ['Ticket'],
    }),

    // Get event tickets detail by eventId
    getEventTicketsDetail: builder.query({
      query: eventId => ({
        url: `/ticket/upcoming/${eventId}/all`,
        method: 'GET',
      }),
      providesTags: (result, error, eventId) => [{ type: 'Ticket', id: eventId }],
    }),

    // Download ticket by ticket id
    downloadTicket: builder.query({
      query: ticketId => ({
        url: `/ticket/download/${ticketId}`,
        method: 'GET',
        responseHandler: 'blob',
      }),
    }),
  }),
});

// Export hooks
export const {
  useGetEventsQuery,
  useGetAllEventsQuery,
  useGetFeaturedEventsQuery,
  useGetCustomerServicesQuery,
  useGetAllServicesQuery,
  useGetServiceByIdCustomerQuery,
  useToggleFavoriteServiceMutation,
  useAddServiceRatingMutation,
  useAddProviderServiceReviewMutation,
  useGetOrdersQuery,
  useCreateOrderMutation,
  useReserveSeatsMutation,
  useBookSeatsTheatreMutation,
  useBookOpenSeatsMutation,
  useGetUpcomingTicketListQuery,
  useGetEventTicketsQuery,
  useDownloadTicketQuery,
  useToggleFavoriteEventMutation,
  useGetAllFavoriteServicesQuery,
  useGetAllFavoriteEventsQuery,
  useGetAllBookingsQuery,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
  useGetUpcomingTicketsQuery,
  useGetEventTicketsDetailQuery,
} = customerApi;

export default customerApi;
