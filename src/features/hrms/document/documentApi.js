import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const documentApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    documentList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/document?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentView: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/document/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/hrms/document`,
        method: 'POST',
        body: body
      })
    }),
    documentUploadMasterFile: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/document/${id}/masterfile`,
        method: 'PUT',
        body: body
      })
    }),
    documentDeleteMasterFile: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/document/${id}/masterfile`,
        method: 'DELETE',
      })
    }),
    documentCategory: builder.query({
      query: () => ({
        url: `/api/v1/hrms/document/category`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 3600,
    }),
    documentCoordinate: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/document/${id}/coordinate`,
        method: 'PUT',
        body: body
      })
    }),
    documentExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/document/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    documentExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/document/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useDocumentListQuery,
  useDocumentViewQuery,
  useDocumentUploadMasterFileMutation,
  useDocumentDeleteMasterFileMutation,
  useDocumentCreateMutation,
  useDocumentExportCsvMutation,
  useLazyDocumentCategoryQuery,
  useDocumentCoordinateMutation,
  useDocumentExportExcelMutation,
} = documentApi;
