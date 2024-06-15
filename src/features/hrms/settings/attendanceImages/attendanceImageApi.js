import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const attendanceImageApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        attendanceImageList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/attendanceImage?${serialize(filters)}`,
            }),
            keepUnusedDataFor: 10800, // Seconds
            transformResponse: (response) => response.data,
        }),
        attendanceImageDownloadSingle: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/attendanceImage/downloadSingle?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
    }),
})

export const {
    useAttendanceImageListQuery,
    useAttendanceImageDownloadSingleMutation
} = attendanceImageApi;