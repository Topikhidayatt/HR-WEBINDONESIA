import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const reportPraInvoiceApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        reportPraInvoiceView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportPraInvoice?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportPraInvoiceExportExcel: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportPraInvoice/excel/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportPraInvoiceExportCsv: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportPraInvoice/csv/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob(),
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportPraInvoiceViewMutation,
    useReportPraInvoiceExportCsvMutation,
    useReportPraInvoiceExportExcelMutation,
} = reportPraInvoiceApi;