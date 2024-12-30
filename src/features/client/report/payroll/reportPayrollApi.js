import { serialize } from '../../../../utils/utils';
import { apiSliceCompany } from '../../../../utils/mainApiQuery';

export const reportPayrollApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        reportPayrollView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/company/reportPayroll?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportPayrollExport: builder.mutation({
            query: ({ filters, body, type }) => ({
                url: `/api/v1/company/reportPayroll/${type}/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useReportPayrollViewMutation,
    useReportPayrollExportMutation,
} = reportPayrollApi;