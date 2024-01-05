import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const recapitulationApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    recapitulationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/recapitulation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
  overrideExisting: true,
})

export const {
  useRecapitulationListQuery
} = recapitulationApi;