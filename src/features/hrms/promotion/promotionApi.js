import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const promotionApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    promotionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/promotion?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    promotionExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/promotion/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    promotionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/promotion/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
  })
})

export const {
  usePromotionListQuery,
  usePromotionExportCsvMutation,
  usePromotionExportExcelMutation
} = promotionApi;