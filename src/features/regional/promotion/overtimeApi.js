import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const overtimeApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    overtimeasd: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/overtimeRequest?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
      keepUnusedDataFor: 0,
    }),
  })
})

export const {
  useOvertimeasdQuery
} = overtimeApi;