import { serialize } from '@utils/Utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const PayslipApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    payslipList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/payslip?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipCreate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/payslip/${id}`,
        method: 'POST',
      }),
      transformResponse: (response) => response.data,
    }),
    payslipGenerate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/payslip/${id}/generate`,
        method: 'POST',
      })
    }),
    payslipDetail: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/payslip/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetailBenefit: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/payslip/${id}/benefit`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetailHeader: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/payslip/headers/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetailData: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/payslip/data/${id}?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipExportCsv: builder.mutation({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/payslip/csv/export/${id}?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
    payslipExportExcel: builder.mutation({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/payslip/excel/export/${id}?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
    payslipImport: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/payslip/${id}/import`,
        method: 'PUT',
        body: body
      })
    }),
    salaryTemplate: builder.mutation({
      query: (id) => ({
        url: `/api/v1/hrms/payslip/${id}/template`,
        responseHandler: (response) => response.blob(),
      }),
    }),
    payslipPublish: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/payslip/${id}/publish`,
        method: 'PUT',
      })
    }),
    payslipChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/payslip/${id}/checked`,
        method: 'PUT',
      })
    }),
    payslipApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/payslip/${id}/approved`,
        method: 'PUT',
      })
    }),
    payslipReject: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/payslip/${id}/reject`,
        method: 'PUT',
      })
    }),
  }),
})

export const {
  usePayslipListQuery,
  useLazyPayslipListQuery,
  usePayslipCreateMutation,
  usePayslipDetailQuery,
  usePayslipDetailBenefitQuery,
  usePayslipDetailHeaderQuery,
  usePayslipDetailDataQuery,
  usePayslipExportCsvMutation,
  usePayslipExportExcelMutation,
  usePayslipGenerateMutation,
  usePayslipPublishMutation,
  usePayslipCheckedMutation,
  usePayslipApprovedMutation,
  useSalaryTemplateMutation,
  usePayslipImportMutation,
  usePayslipRejectMutation,
} = PayslipApi;