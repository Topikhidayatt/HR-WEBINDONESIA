import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const employeeApi = apiSliceHrms.injectEndpoints({
  endpoints: (builder) => ({
    employeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/employee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0, // Seconds
    }),
    employeeCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/hrms/employee`,
        method: 'POST',
        body: body
      })
    }),
    employeeView: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/employee/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0, // Seconds
    }),
    employeeViewInsurances: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/employee/${id}/insurances`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewAllowances: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/employee/${id}/allowances`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewAllDocuments: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/employee/${id}/documents`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeViewDeductions: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/employee/${id}/deductions`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeUpdate: builder.mutation({
      query: ({ id, type, body }) => ({
        url: `api/v1/hrms/employee/${id}/${type}`,
        method: 'PUT',
        body: body
      })
    }),
    employeeNonActive: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/employee/${id}/nonactive`,
        method: 'PUT',
        body: body
      })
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
  }),
})

export const {
  useEmployeeCreateMutation,
  useEmployeeListQuery,
  useEmployeeViewQuery,
  useEmployeeUpdateMutation,
  useEmployeeExportCsvMutation,
  useEmployeeNonActiveMutation,
  useEmployeeExportExcelMutation,
  useEmployeeViewDeductionsQuery,
  useEmployeeViewInsurancesQuery,
  useEmployeeViewAllowancesQuery,
  useEmployeeViewAllDocumentsQuery,
  useLazyEmployeeListQuery,
  useLazyEmployeeViewAllowancesQuery,
  useLazyEmployeeViewInsurancesQuery,
  useLazyEmployeeViewDeductionsQuery,
  useLazyEmployeeViewAllDocumentsQuery,
} = employeeApi;