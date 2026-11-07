import { createApi } from "@reduxjs/toolkit/query/react";
import {baseQuery} from "./api"


export const auth = createApi({
  reducerPath:'auth',
  baseQuery: baseQuery,
  tagTypes:['User'],

  endpoints:(builder) => ({
      login: builder.mutation({
        query: (credentials) => ({
          url: 'login',
          method: 'POST',
          body: credentials,
        }),
      }),
      register: builder.mutation({
        query: (credentials) =>({
          url: 'register',
          method:'POST',
          body:credentials
        }),
      }),
      logout: builder.mutation({
      query: () => ({
        url: 'logout',
        method: 'POST',
      }),
    }),
  }),
})

export const { useLoginMutation ,useRegisterMutation , useLogoutMutation} = auth;