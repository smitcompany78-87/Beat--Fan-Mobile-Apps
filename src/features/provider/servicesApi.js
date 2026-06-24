/**
 * Services API
 * RTK Query endpoints for service management using endpoint injection
 */

import { baseApi } from '../../store/api/baseApi';

/** Shared default args — reuse everywhere so RTK Query cache keys stay aligned. */
export const DEFAULT_SERVICE_FILTER = {
  category: '',
  status: '',
  search: '',
};

export const buildServiceFilterParams = (overrides = {}) => ({
  ...DEFAULT_SERVICE_FILTER,
  ...overrides,
});

// Inject endpoints into baseApi
export const servicesApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    // Get all services for current provider
    getServices: builder.query({
      query: params => ({
        // Use provider-facing endpoint for listing services
        url: '/provider/service/all',
        method: 'GET',
        params,
      }),
      providesTags: result =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Service', id })),
              { type: 'Service', id: 'LIST' },
            ]
          : [{ type: 'Service', id: 'LIST' }],
    }),

    // Get single service by ID
    getServiceById: builder.query({
      query: id => ({
        url: `/provider/service/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Service', id }],
    }),

    // Create new service
    createService: builder.mutation({
      query: serviceData => ({
        url: '/provider/service/addOrUpdate',
        method: 'POST',
        body: serviceData,
      }),
      invalidatesTags: ['Service'],
    }),

    // Update service
    updateService: builder.mutation({
      query: serviceData => ({
        url: '/provider/service/addOrUpdate',
        method: 'POST',
        body: serviceData,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: 'Service', id: arg?.id },
        'Service',
      ],
    }),

    // Delete service
    deleteService: builder.mutation({
      query: id => ({
        url: `/provider/service/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Service'],
    }),

    // Toggle service active/inactive status
    toggleServiceStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: '/provider/service/status/update',
        method: 'POST',
        body: { id: String(id), status },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Service', id },
        'Service',
      ],
    }),

    // Upload service media
    uploadServiceMedia: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/services/${id}/media`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Service', id }],
    }),

    // Delete service media
    deleteServiceMedia: builder.mutation({
      query: ({ id, mediaId }) => ({
        url: `/services/${id}/media/${mediaId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Service', id }],
    }),

    // Get service categories
    getServiceCategories: builder.query({
      query: () => ({
        url: '/categories/all',
        method: 'GET',
      }),
      providesTags: ['Category'],
    }),

    // Get featured services
    getFeaturedServices: builder.query({
      query: () => ({
        url: '/services/featured',
        method: 'GET',
      }),
      providesTags: ['Service'],
    }),
  }),
});

// Export hooks
export const {
  useGetServicesQuery,
  useGetServiceByIdQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
  useToggleServiceStatusMutation,
  useUploadServiceMediaMutation,
  useDeleteServiceMediaMutation,
  useGetServiceCategoriesQuery,
  useGetFeaturedServicesQuery,
} = servicesApi;
