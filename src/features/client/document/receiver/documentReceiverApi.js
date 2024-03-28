import { serialize } from '../../../../utils/Utils';
import { apiSliceCompany } from '../../../../utils/mainApiQuery';

export const documentReceiverApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        keepUnusedDataFor: 20, // Seconds
        documentReceiverList: builder.query({
            query: (filters) => ({
                url: `/api/v1/company/documentReceiver?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
        }),
        documentReceiverExportCsv: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/company/documentReceiver/csv/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
        documentReceiverExportExcel: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/company/documentReceiver/excel/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
    }),
})

export const {
    useDocumentReceiverListQuery,
    useDocumentReceiverExportCsvMutation,
    useDocumentReceiverExportExcelMutation,
} = documentReceiverApi;