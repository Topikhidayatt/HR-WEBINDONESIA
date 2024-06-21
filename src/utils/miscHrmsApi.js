import { serialize } from "./Utils";
import { apiSliceHrms } from "./mainApiQuery";

export const miscHrmsApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    // HRMS
    companySettings: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/misc/company/${id}/settings`,
      }),
      keepUnusedDataFor: 0,
      transformResponse: (response) => response.data,
    }),
    employeeByCompany: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/misc/employees/${id}`,
      }),
      keepUnusedDataFor: 43200,
      transformResponse: (response) => response.data,
    }),
    companyPositionMiscList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/misc/positions?${serialize(filters)}`,
      }),
      keepUnusedDataFor: 43200,
      transformResponse: (response) => response.data,
    }),
    companyMiscList: builder.query({
      query: () => ({
        url: `/api/v1/hrms/misc/companies`,
      }),
      keepUnusedDataFor: 43200,
      transformResponse: (response) => response.data,
    }),
    companyMiscAdmin: builder.query({
      query: (filters = {}) => ({
        url: `/api/v1/hrms/misc/companyAdmin?${serialize(filters)}`,
      }),
      keepUnusedDataFor: 43200,
      transformResponse: (response) => response.data,
    }),
    privilege: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/misc/privileges?${serialize(filters)}`,
      }),
      keepUnusedDataFor: 0,
      transformResponse: (response) => response.data,
    }),
    invoiceTemplate: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/prainvoice/${id}/invoiceTemplate`,
      }),
      keepUnusedDataFor: 0,
      transformResponse: (response) => response.data,
    }),
    payslipTemplate: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/payslip/${id}/payslipTemplate`,
      }),
      keepUnusedDataFor: 0,
      transformResponse: (response) => response.data,
    }),
    statusPTKP: builder.query({
      query: () => ({
        url: `/api/v1/hrms/misc/statusPTKP`,
      }),
      keepUnusedDataFor: 43200,
      transformResponse: (response) => response.data,
    }),
    bankList: builder.query({
      query: () => ({
        url: `/api/v1/hrms/misc/banks`,
      }),
      keepUnusedDataFor: 43200,
      transformResponse: (response) => response.data,
    }),
  })
})

export const {
  useLazyCompanySettingsQuery,
  useLazyEmployeeByCompanyQuery,
  useCompanyPositionMiscListQuery,
  useLazyStatusPTKPQuery,
  useLazyCompanyPositionMiscListQuery,
  useLazyCompanyMiscListQuery,
  useCompanyMiscListQuery,
  useLazyPrivilegeQuery,
  useCompanyMiscAdminQuery,
  useLazyCompanyMiscAdminQuery,
  useLazyInvoiceTemplateQuery,
  useLazyPayslipTemplateQuery,
  useLazyBankListQuery,
} = miscHrmsApi;