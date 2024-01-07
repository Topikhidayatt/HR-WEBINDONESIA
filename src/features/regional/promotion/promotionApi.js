import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const promotionApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    promotionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/promotion?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    promotionCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/promotion`,
          method: 'POST',
          body: body
        };
      }
    }),
  })
})

export const {
  usePromotionListQuery,
  usePromotionCreateMutation
} = promotionApi;