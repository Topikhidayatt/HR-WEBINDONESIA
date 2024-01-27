import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const demotionApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    demotionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/demotion?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    demotionTypeList: builder.query({
      query: () => ({
        url: `/api/v1/regional/demotion/type`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 3600,
    }),
    demotionExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/demotion/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    demotionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/demotion/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    demotionCreate: builder.mutation({
      query: (body) => ({
        url: '/api/v1/regional/demotion',
        method: 'POST',
        body: body
      })
    }),
  })
})

export const {
  useDemotionListQuery,
  useLazyDemotionTypeListQuery,
  useDemotionExportCsvMutation,
  useDemotionExportExcelMutation,
  useDemotionCreateMutation
} = demotionApi;