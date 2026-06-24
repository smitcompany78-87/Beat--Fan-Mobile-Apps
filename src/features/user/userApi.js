/**
 * User API
 * RTK Query endpoints for user operations using endpoint injection
 */

import { baseApi } from '../../store/api/baseApi';

// Inject endpoints into baseApi
export const userApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    // Get user profile
    getProfile: builder.query({
      query: () => ({
        // Use the /user/profile endpoint (backend expects this)
        url: '/user/profile',
        method: 'GET',
      }),
      providesTags: ['User', 'Profile'],
    }),

    // Update user profile
    updateProfile: builder.mutation({
      query: profileData => ({
        url: '/profile',
        method: 'PUT',
        body: profileData,
      }),
      invalidatesTags: ['User', 'Profile'],
    }),

    // Update language preference
    updateLang: builder.mutation({
      query: ({ lang }) => ({
        url: '/profile/lang',
        method: 'PUT',
        body: { lang },
      }),
      invalidatesTags: ['User', 'Profile'],
    }),

    // Delete account
    deleteAccount: builder.mutation({
      query: () => ({
        url: '/user/delete-account',
        method: 'POST',
      }),
      invalidatesTags: ['User', 'Auth'],
    }),

    // Update profile picture
    updateProfilePicture: builder.mutation({
      query: formData => ({
        url: '/profile/picture',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['User', 'Profile'],
    }),

    // Get user settings
    getUserSettings: builder.query({
      query: () => ({
        url: '/settings',
        method: 'GET',
      }),
      providesTags: ['User'],
    }),

    // Update user settings
    updateUserSettings: builder.mutation({
      query: settings => ({
        url: '/settings',
        method: 'PUT',
        body: settings,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

// Export hooks
export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdateLangMutation,
  useDeleteAccountMutation,
  useUpdateProfilePictureMutation,
  useGetUserSettingsQuery,
  useUpdateUserSettingsMutation,
} = userApi;
