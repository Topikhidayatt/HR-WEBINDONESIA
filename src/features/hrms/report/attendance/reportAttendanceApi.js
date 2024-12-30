import { serialize } from '@utils/utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const reportAttendanceApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        reportAttendanceView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportAttendance?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportAttendanceExportExcel: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportAttendance/excel/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportAttendanceExportCsv: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportAttendance/csv/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob(),
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportAttendanceViewMutation,
    useReportAttendanceExportCsvMutation,
    useReportAttendanceExportExcelMutation
} = reportAttendanceApi;