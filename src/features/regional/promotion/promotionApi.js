import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const promotionApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    promotionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/promotion?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    promotionExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/promotion/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    promotionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/promotion/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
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
  usePromotionExportExcelMutation,
  usePromotionExportCsvMutation,
  usePromotionCreateMutation
} = promotionApi;