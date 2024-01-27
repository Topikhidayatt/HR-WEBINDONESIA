import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const scheduleApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    scheduleList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/schedule?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
      keepUnusedDataFor: 0,
    }),
    scheduleCreate: builder.mutation({
      query: (body) => ({
        url: `/api/v1/regional/schedule`,
        method: 'POST',
        body: body
      }),
    }),

  }),
})

export const {
  useScheduleListQuery,
  useScheduleCreateMutation
} = scheduleApi;