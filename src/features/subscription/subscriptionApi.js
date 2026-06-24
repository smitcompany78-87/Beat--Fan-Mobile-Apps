import { baseApi } from '../../store/api/baseApi';

export const subscriptionApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getAllSubscriptionPlans: builder.query({
      query: () => ({
        url: '/subscription/plans/all',
        method: 'GET',
      }),
      providesTags: ['Subscription'],
    }),

    subscribe: builder.mutation({
      query: ({ planId, ...body }) => ({
        url: '/subscription/subscribe',
        method: 'POST',
        body: {
          plan_id: planId,
          ...body,
        },
      }),
      invalidatesTags: ['Subscription', 'User', 'Auth'],
    }),
  }),
});

export const { useGetAllSubscriptionPlansQuery, useSubscribeMutation } =
  subscriptionApi;
