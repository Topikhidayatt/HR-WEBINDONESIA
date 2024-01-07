import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const AttendanceApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    attendanceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/attendance?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  })
})

export const {
  useAttendanceListQuery
} = AttendanceApi;