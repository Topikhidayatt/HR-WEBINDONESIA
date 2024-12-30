import { serialize } from '../../../../utils/utils';
import { apiSliceCompany } from '../../../../utils/mainApiQuery';

const documentApi = apiSliceCompany.injectEndpoints({
  endpoints: builder => ({
    documentList: builder.query({
      query: (filters) => ({
        url: `/api/v1/company/document?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentEmployeeList: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/company/document/${id}/employee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentDetail: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/company/document/${id}/detail?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentView: builder.query({
      query: (id) => ({
        url: `/api/v1/company/document/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentGetBalance: builder.query({
      query: () => ({
        url: `/api/v1/company/document/balance`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentCategory: builder.query({
      query: () => ({
        url: `/api/v1/company/document/category`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 3600,
    }),
    documentExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/company/document/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    documentExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/company/document/excel/export?${serialize(filters)}`,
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
