import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    keepUnusedDataFor: 20, // Seconds
    employeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/employee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeNonactiveList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeNonActive?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeView: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/employee/${id}`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employee/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    employeeExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employee/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    employeeNonactiveExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeNonActive/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    employeeNonactiveExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeNonActive/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useEmployeeListQuery,
  useEmployeeViewQuery,
  useEmployeeExportCsvMutation,
  useEmployeeExportExcelMutation,
  useEmployeeNonactiveListQuery,
  useEmployeeNonactiveExportCsvMutation,
  useEmployeeNonactiveExportExcelMutation,
} = employeeApi;