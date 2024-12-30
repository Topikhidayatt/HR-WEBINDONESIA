import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

const essApi = apiSliceHrms.injectEndpoints({
  endpoints: (builder) => ({
    essList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/ess?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0, // Seconds
    }),
    essResetLogin: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/ess/${id}`,
        method: 'PUT',
      })
    }),
  }),
})

export const {
  useEssListQuery,
  useEssResetLoginMutation
} = essApi;