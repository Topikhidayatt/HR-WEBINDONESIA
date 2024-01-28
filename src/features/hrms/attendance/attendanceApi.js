import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const AttendanceApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    attendanceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/attendance?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    attendanceCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/hrms/attendance`,
          method: 'POST',
          body: body
        };
      }
    }),
    attendanceView: builder.query({
      query: ({ id, month, year }) => ({
        url: `/api/v1/hrms/attendance/${id}/${month}/${year}`,
      }),
      transformResponse: (response) => response.data,
    }),
    attendanceExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/attendance/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    attendanceExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/attendance/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useAttendanceListQuery,
  useLazyAttendanceListQuery,
  useAttendanceViewQuery,
  useAttendanceCreateMutation,
  useAttendanceExportCsvMutation,
  useAttendanceExportExcelMutation
} = AttendanceApi;