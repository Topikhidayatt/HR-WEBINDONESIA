import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const reportEmployeeApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        reportEmployeeView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportEmployee?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportEmployeeExportExcel: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportEmployee/excel/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportEmployeeExportCsv: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportEmployee/csv/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob(),
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportEmployeeViewMutation,
    useReportEmployeeExportCsvMutation,
    useReportEmployeeExportExcelMutation
} = reportEmployeeApi;