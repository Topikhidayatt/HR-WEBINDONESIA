import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const rotationApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    rotationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/rotation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    rotationExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/rotation/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    rotationExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/rotation/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
  })
})

export const {
  useRotationListQuery,
  useRotationExportCsvMutation,
  useRotationExportExcelMutation,
} = rotationApi;