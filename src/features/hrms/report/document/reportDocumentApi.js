import { serialize } from '@utils/utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const reportDocumentApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        reportDocumentView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportDocument?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportDocumentExportExcel: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportDocument/excel/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportDocumentExportCsv: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportDocument/csv/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob(),
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportDocumentViewMutation,
    useReportDocumentExportCsvMutation,
    useReportDocumentExportExcelMutation,
} = reportDocumentApi;