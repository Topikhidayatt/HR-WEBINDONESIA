import { serialize } from '../../../utils/utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const payslipApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    payslipList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/payslip?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetail: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/payslip/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetailBenefit: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/payslip/${id}/benefit`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetailHeader: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/payslip/headers/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipDetailData: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/regional/payslip/data/${id}?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    payslipExportCsv: builder.mutation({
      query: ({ id, filters }) => ({
        url: `/api/v1/regional/payslip/csv/export/${id}?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
    payslipExportExcel: builder.mutation({
      query: ({ id, filters }) => ({
        url: `/api/v1/regional/payslip/excel/export/${id}?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
  }),
  overrideExisting: true,
})

export const {
  usePayslipListQuery,
  usePayslipDetailQuery,
  usePayslipDetailBenefitQuery,
  usePayslipDetailHeaderQuery,
  usePayslipDetailDataQuery,
  usePayslipExportCsvMutation,
  usePayslipExportExcelMutation
} = payslipApi;