import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const overtimeApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    rotationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/rotation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    rotationExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/rotation/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    rotationExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/rotation/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    rotationCreate: builder.mutation({
      query: (body) => ({
        url: '/api/v1/regional/rotation',
        method: 'POST',
        body: body
      })
    }),
  })
})

export const {
  useRotationListQuery,
  useRotationExportCsvMutation,
  useRotationExportExcelMutation,
  useRotationCreateMutation,
} = overtimeApi;