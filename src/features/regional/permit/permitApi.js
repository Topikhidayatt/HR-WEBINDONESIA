import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const permitApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    permitList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/permitRequest?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
  overrideExisting: true,
})


export const {
  usePermitListQuery
} = permitApi;