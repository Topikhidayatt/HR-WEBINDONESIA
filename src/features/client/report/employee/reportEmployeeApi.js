import { serialize } from '../../../../utils/utils';
import { apiSliceCompany } from '../../../../utils/mainApiQuery';

export const reportEmployeeApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        reportEmployeeView: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/company/reportEmployee?${serialize(filters)}`,
                method: 'POST',
                body: body
            }),
        }),
        reportEmployeeExportExcel: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/company/reportEmployee/excel/export?${serialize(filters)}`,
                method: 'POST',
                body: body,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        reportEmployeeExportCsv: builder.mutation({
            query: ({ filters, body }) => ({
                url: `/api/v1/company/reportEmployee/csv/export?${serialize(filters)}`,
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