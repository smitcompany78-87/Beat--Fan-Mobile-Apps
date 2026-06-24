/**
 * Provider API
 * RTK Query endpoints for provider operations using endpoint injection
 */

import { baseApi } from '../../store/api/baseApi';

/** Shared default args — reuse everywhere so RTK Query cache keys stay aligned. */
export const DEFAULT_PROVIDER_LIST_PARAMS = { page: 1 };

export const buildProviderListParams = (overrides = {}) => {
  const params = { ...DEFAULT_PROVIDER_LIST_PARAMS };
  Object.entries(overrides).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params[key] = value;
    }
  });
  return params;
};

// Inject endpoints into baseApi
export const providerApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    // Get providers list with optional filters
    getProviders: builder.query({
      query: params => ({
        url: '/providers',
        method: 'GET',
        params,
      }),
      providesTags: result =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Provider', id })),
              { type: 'Provider', id: 'LIST' },
            ]
          : [{ type: 'Provider', id: 'LIST' }],
    }),

    // Get single provider by ID
    getProviderById: builder.query({
      query: id => ({
        url: `/providers/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Provider', id }],
    }),

    // Get current provider's own profile
    getMyProviderProfile: builder.query({
      query: () => ({
        url: '/providers/me',
        method: 'GET',
      }),
      providesTags: ['Provider', 'Profile'],
    }),

    // Create provider profile (initial setup)
    createProviderProfile: builder.mutation({
      query: providerData => ({
        url: '/providers',
        method: 'POST',
        body: providerData,
      }),
      invalidatesTags: ['Provider', 'Profile'],
    }),

    // Update provider profile
    updateProviderProfile: builder.mutation({
      query: ({ id, ...providerData }) => ({
        url: `/providers/${id}`,
        method: 'PUT',
        body: providerData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Provider', id },
        'Provider',
        'Profile',
      ],
    }),

    addOrUpdateProviderDetails: builder.mutation({
      query: providerData => ({
        url: '/provider/details/addOrUpdate',
        method: 'POST',
        body: providerData,
      }),
      invalidatesTags: ['Provider', 'Profile', 'User'],
    }),

    // Update provider availability
    updateAvailability: builder.mutation({
      query: ({ id, availability }) => ({
        url: `/providers/${id}/availability`,
        method: 'PUT',
        body: { availability },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Provider', id },
        'Availability',
      ],
    }),

    // Get provider availability
    getProviderAvailability: builder.query({
      query: id => ({
        url: `/providers/${id}/availability`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [
        { type: 'Provider', id },
        'Availability',
      ],
    }),

    // Get provider reviews
    getProviderReviews: builder.query({
      query: id => ({
        url: `/providers/${id}/reviews`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Provider', id }, 'Review'],
    }),

    // Upload provider media (images/videos)
    uploadProviderMedia: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/providers/${id}/media`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Provider', id }],
    }),

    // Delete provider media
    deleteProviderMedia: builder.mutation({
      query: ({ id, mediaId }) => ({
        url: `/providers/${id}/media/${mediaId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Provider', id }],
    }),

    // Toggle provider active status
    toggleProviderStatus: builder.mutation({
      query: id => ({
        url: `/providers/${id}/toggle-status`,
        method: 'POST',
      }),
      invalidatesTags: (result, error, id) => [{ type: 'Provider', id }],
    }),

    // Get all providers (alternative backend path used on home)
    getAllProviders: builder.query({
      query: params => ({
        url: '/provider/all',
        method: 'GET',
        params,
      }),
      providesTags: result =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Provider', id })),
              { type: 'Provider', id: 'ALL' },
            ]
          : [{ type: 'Provider', id: 'ALL' }],
    }),

    // Get provider details (detailed provider info endpoint)
    getProviderDetails: builder.query({
      query: id => ({
        url: `/provider/details/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) =>
        result && result.data
          ? [
              { type: 'Provider', id: result.data.id },
              { type: 'ProviderDetail', id: result.data.id },
            ]
          : [{ type: 'Provider', id: 'DETAIL' }],
    }),

    // Get all categories (used by provider home)
    getAllCategories: builder.query({
      query: () => ({
        url: '/categories/all',
        method: 'GET',
      }),
      providesTags: ['Category'],
    }),
  }),
});

// Export hooks
export const {
  useGetProvidersQuery,
  useGetProviderByIdQuery,
  useGetMyProviderProfileQuery,
  useCreateProviderProfileMutation,
  useUpdateProviderProfileMutation,
  useAddOrUpdateProviderDetailsMutation,
  useUpdateAvailabilityMutation,
  useGetProviderAvailabilityQuery,
  useGetProviderReviewsQuery,
  useUploadProviderMediaMutation,
  useDeleteProviderMediaMutation,
  useToggleProviderStatusMutation,
  useGetAllProvidersQuery,
  useGetProviderDetailsQuery,
  useGetAllCategoriesQuery,
} = providerApi;
