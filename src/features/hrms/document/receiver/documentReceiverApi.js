import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const documentReceiverApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        keepUnusedDataFor: 20, // Seconds
        documentReceiverList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/documentReceiver?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
        }),
        documentReceiverExportCsv: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/documentReceiver/csv/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
        documentReceiverExportExcel: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/documentReceiver/excel/export?${serialize(filters)}`,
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