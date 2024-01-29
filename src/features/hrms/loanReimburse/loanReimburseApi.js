import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

const loanReimburseApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    loanReimburseList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/loanReimburse?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    loanReimburseExportExcel: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/loanReimburse/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    loanReimburseExportCsv: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/loanReimburse/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useLoanReimburseListQuery,
  useLoanReimburseExportCsvMutation,
  useLoanReimburseExportExcelMutation
} = loanReimburseApi;