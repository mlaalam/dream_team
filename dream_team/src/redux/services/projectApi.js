import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "./api";


export const projectApi = createApi({
  reducerPath: 'project',
  baseQuery: baseQuery,

  endpoints: (builder) =>({
    getProjects: builder.query({
      query: () => '/projects',
    }),
  })
})

export const { useGetProjectsQuery } = projectApi