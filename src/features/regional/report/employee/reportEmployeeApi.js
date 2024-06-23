import { serialize } from '../../../../utils/Utils';
import { apiSliceRegional } from '../../../../utils/mainApiQuery';

export const reportEmployeeApi = apiSliceRegional.injectEndpoints({
    endpoints: builder => ({
        reportEmployeeView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/regional/reportEmployee?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportEmployeeExportExcel: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/regional/reportEmployee/excel/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportEmployeeExport: builder.mutation({
            query: ({ filters, body, type }) => ({
                url: `/api/v1/regional/reportEmployee/${type}/export?${serialize(filters)}`,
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
    useReportEmployeeExportMutation,
} = reportEmployeeApi;