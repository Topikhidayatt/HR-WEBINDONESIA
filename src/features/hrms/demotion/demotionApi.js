import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const DemotionApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    demotionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/demotion?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    demotionExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/demotion/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    demotionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/demotion/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
  })
})

export const {
  useDemotionListQuery,
  useDemotionExportCsvMutation,
  useDemotionExportExcelMutation,
} = DemotionApi;