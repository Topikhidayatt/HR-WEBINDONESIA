import { serialize } from '@utils/Utils';
import { apiSliceRegional } from '../../../../utils/mainApiQuery';

export const reportAttendanceApi = apiSliceRegional.injectEndpoints({
    endpoints: builder => ({
        reportAttendanceView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/regional/reportAttendance?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportAttendanceExport: builder.mutation({
            query: ({ filters, body, type }) => ({
                url: `/api/v1/regional/reportAttendance/${type}/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportAttendanceViewMutation,
    useReportAttendanceExportMutation,
} = reportAttendanceApi;