import { serialize } from '../../../../utils/Utils';
import { apiSliceRegional } from '../../../../utils/mainApiQuery';

export const documentReceiverApi = apiSliceRegional.injectEndpoints({
    endpoints: builder => ({
        keepUnusedDataFor: 20, // Seconds
        documentReceiverList: builder.query({
            query: (filters) => ({
                url: `/api/v1/regional/documentReceiver?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
        }),
        documentReceiverExportCsv: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/regional/documentReceiver/csv/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
        documentReceiverExportExcel: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/regional/documentReceiver/excel/export?${serialize(filters)}`,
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