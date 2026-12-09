import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { CreateRequestDto, RecordRequest } from '../types'

// One API description. RTK Query generates a React hook for each endpoint below.
export const requestsApi = createApi({
  reducerPath: 'requestsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/Requests',
    // The API sends plain text for 400 and 409 errors. This reads JSON or text by content type.
    responseHandler: 'content-type',
  }),
  // A tag marks cached data. Changing a request invalidates the tag, so the list loads again.
  tagTypes: ['Request'],
  endpoints: (builder) => ({
    getRequests: builder.query<RecordRequest[], void>({
      query: () => '',
      providesTags: ['Request'],
    }),
    getRequest: builder.query<RecordRequest, number>({
      query: (id) => `/${id}`,
      providesTags: ['Request'],
    }),
    createRequest: builder.mutation<RecordRequest, CreateRequestDto>({
      query: (body) => ({ url: '', method: 'POST', body }),
      invalidatesTags: ['Request'],
    }),
    advanceRequest: builder.mutation<RecordRequest, number>({
      query: (id) => ({ url: `/${id}/advance`, method: 'PUT' }),
      // Runs after success and after an error. A 409 means the list is stale, so it reloads too.
      invalidatesTags: ['Request'],
    }),
  }),
})

export const {
  useGetRequestsQuery,
  useGetRequestQuery,
  useCreateRequestMutation,
  useAdvanceRequestMutation,
} = requestsApi
