import { serialize } from '../../../utils/utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const overtimeApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    overtimeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/overtimeRequest?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    overtimeExportExcel: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/overtimeRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    overtimeExportCsv: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/overtimeRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useOvertimeListQuery,
  useLazyOvertimeCommentListQuery,
  useOvertimeApproveMutation,
  useOvertimeRejectMutation,
  useOvertimeCheckedMutation,
  useOvertimeCreateMutation,
  useOvertimeUpdateMutation,
  useOvertimeExportExcelMutation,
  useOvertimeExportCsvMutation
} = overtimeApi;