import { createApi } from '@reduxjs/toolkit/query/react';
import {baseQuery} from "./api"

export const serviceApi = createApi({
  reducerPath: 'service',
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    getService: builder.query({ 
      query: () => '/services',
    }),
  }),
});

export const { useGetServiceQuery } = serviceApi;