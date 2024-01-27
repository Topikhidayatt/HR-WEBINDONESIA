import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const recapitulationApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    recapitulationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/recapitulation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/recapitulation`,
          method: 'POST',
          body: body
        };
      }
    }),
  }),
  overrideExisting: true,
})

export const {
  useRecapitulationListQuery,
  useRecapitulationCreateMutation
} = recapitulationApi;