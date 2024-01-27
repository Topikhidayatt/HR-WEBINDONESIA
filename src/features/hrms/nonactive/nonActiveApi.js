import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const nonActiveApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    keepUnusedDataFor: 20, // Seconds
    nonActiveList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeNonActive?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
    }),
    nonActiveExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeNonActive/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    nonActiveExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeNonActive/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useNonActiveListQuery,
  useNonActiveExportCsvMutation,
  useNonActiveExportExcelMutation,
} = nonActiveApi;