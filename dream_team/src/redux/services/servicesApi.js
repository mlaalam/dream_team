import { createApi } from '@reduxjs/toolkit/query/react';
import {baseQuery} from "./api"

export const serviceApi = createApi({
  reducerPath: 'service',
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    getService: builder.query({ 
      query: () => '/services',
    }),
    getLikedServices: builder.query({
      query: () => "/services/like",
      providesTags: ["LikedServices"],
    }),
    likeService: builder.mutation({
      query: (id) => ({
        url: `/services/${id}/like`,
        method: 'POST',
      }),
      invalidatesTags: ['LikedServices', 'Services'],
    }),
    unlikeService: builder.mutation({
      query: (id) => ({
        url: `/services/${id}/like`,
        method: 'DELETE',
      }),
      invalidatesTags: ['LikedServices', 'Services'],
    }),
    checkoutPlan: builder.mutation({
      query: (planId) => ({
        url: `/plans/${planId}/checkout`,
        method: "POST",
      }),
    }),
  }),
});

export const { useGetServiceQuery , useLikeServiceMutation ,useUnlikeServiceMutation , useGetLikedServicesQuery,useCheckoutPlanMutation} = serviceApi;