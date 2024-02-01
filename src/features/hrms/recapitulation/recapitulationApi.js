import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const RecapitulationApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    recapitulationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/recapitulation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationView: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/recapitulation/${id}?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationDetail: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/recapitulation/${id}/detail?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
})

export const {
  useLazyRecapitulationListQuery,
  useRecapitulationViewQuery,
  useRecapitulationDetailQuery
} = RecapitulationApi;