import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./api";

export const reviewsApi = createApi({
  reducerPath: "review",
  baseQuery: baseQuery,
  tagTypes: ["Review"],
  endpoints: (builder) => ({
    getReviews: builder.query({
      query: () => "/reviews",
      providesTags: ["Review"],
    }),
    saveReview: builder.mutation({
      query: (reviewData) => ({
        url: "/reviews",
        method: "POST",
        body: reviewData,
      }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const { useGetReviewsQuery, useSaveReviewMutation } = reviewsApi;