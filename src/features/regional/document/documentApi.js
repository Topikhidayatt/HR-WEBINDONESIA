import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const permitApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    documentList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/document?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/document/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    documentExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/document/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),

  overrideExisting: true,
})

export const {
  useDocumentListQuery,
  useDocumentExportCsvMutation,
  useDocumentExportExcelMutation
} = permitApi;
