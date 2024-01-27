import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const leaveApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    leaveList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/leaveRequest?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    leaveExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/leaveRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    leaveExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/leaveRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
  }),
})

export const {
  useLeaveListQuery,
  useLeaveExportExcelMutation,
  useLeaveExportCsvMutation
} = leaveApi;