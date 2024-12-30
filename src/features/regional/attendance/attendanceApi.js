import { serialize } from '../../../utils/utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const AttendanceApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    attendanceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/attendance?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    attendanceCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/attendance`,
          method: 'POST',
          body: body
        };
      }
    }),
    attendanceView: builder.query({
      query: ({ id, month, year }) => ({
        url: `/api/v1/regional/attendance/${id}/${month}/${year}`,
      }),
      transformResponse: (response) => response.data,
    }),
    attendanceExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/attendance/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    attendanceExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/attendance/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useAttendanceListQuery,
  useAttendanceViewQuery,
  useAttendanceCreateMutation,
  useAttendanceExportCsvMutation,
  useAttendanceExportExcelMutation
} = AttendanceApi;