import { serialize } from '../../../../utils/utils';
import { apiSliceRegional } from '../../../../utils/mainApiQuery';

const documentApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    documentList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/document?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentEmployeeList: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/regional/document/${id}/employee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentDetail: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/regional/document/${id}/detail?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentView: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/document/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentGetBalance: builder.query({
      query: () => ({
        url: `/api/v1/regional/document/balance`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentCategory: builder.query({
      query: () => ({
        url: `/api/v1/regional/document/category`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 3600,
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
})

export const {
  useDocumentListQuery,
  useDocumentViewQuery,
  useDocumentDetailQuery,
  useLazyDocumentGetBalanceQuery,
  useLazyDocumentEmployeeListQuery,
  useDocumentExportCsvMutation,
  useLazyDocumentCategoryQuery,
  useDocumentExportExcelMutation,
} = documentApi;
