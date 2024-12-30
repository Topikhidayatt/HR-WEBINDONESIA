import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const reportTaxPieceApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        reportTaxPiece: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/hrms/reportTaxPiece?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportPayrollExport: builder.mutation({
            query: ({ filters, body, type }) => ({
                url: `/api/v1/hrms/reportPayroll/${type}/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportPayrollExportBankFormat: builder.mutation({
            query: ({ filters, body, type }) => ({
                url: `/api/v1/hrms/reportPayroll/${type}/bank/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportTaxPieceMutation,
    useReportPayrollExportMutation,
    useReportPayrollExportBankFormatMutation,
} = reportTaxPieceApi;