import { serialize } from '../../../../utils/Utils';
import { apiSliceRegional } from '../../../../utils/mainApiQuery';

export const employeeApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    keepUnusedDataFor: 20, // Seconds
    employeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/employee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0, // Seconds
    }),
    employeeView: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/employee/${id}`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewInsurances: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/employee/${id}/insurances`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewAllowances: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/employee/${id}/allowances`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewAllDocuments: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/employee/${id}/documents`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewAllJobs: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/employee/${id}/jobs`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewDeductions: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/employee/${id}/deductions`,
      }),
      transformResponse: (response) => response.data,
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
  useLazyEmployeeListQuery,
  useEmployeeViewQuery,
  useEmployeeExportCsvMutation,
  useEmployeeExportExcelMutation,
  useEmployeeViewDeductionsQuery,
  useEmployeeViewInsurancesQuery,
  useEmployeeViewAllowancesQuery,
  useEmployeeViewAllJobsQuery,
  useEmployeeViewAllDocumentsQuery,
} = employeeApi;