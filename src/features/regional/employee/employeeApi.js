import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const employeeApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    keepUnusedDataFor: 20, // Seconds
    employeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/employee?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
    }),
    employeeExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/employee/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    employeeExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/employee/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useEmployeeListQuery,
  useEmployeeExportCsvMutation,
  useEmployeeExportExcelMutation,
} = employeeApi;