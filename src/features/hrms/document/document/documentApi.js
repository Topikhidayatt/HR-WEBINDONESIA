import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const documentApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    documentList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/document?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentEmployeeList: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/document/${id}/employee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    documentDetail: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/document/${id}/detail?${serialize(filters)}`,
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
    documentGenerateMultiple: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/document/${id}/generateDocumentMultiple`,
        method: 'PUT',
        body: body
      })
    }),
    documentGenerateSingle: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/document/${id}/generateDocumentSingle`,
        method: 'PUT',
        body: body
      })
    }),
    documentGenerateDetail: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/document/${id}/generateDetail`,
        method: 'PUT',
        body: body
      })
    }),
    documentGetBalance: builder.query({
      query: () => ({
        url: `/api/v1/hrms/document/balance`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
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
    documentDeleteDetailSingle: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/document/${id}/detailSingle`,
        method: 'DELETE',
      })
    }),
    documentDeleteDetailMultiple: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/document/${id}/detailMultiple`,
        method: 'DELETE',
        body,
      })
    }),
    documentDelete: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/document/${id}/header`,
        method: 'DELETE',
      })
    }),
    documentPublish: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/document/${id}/publish`,
        method: 'PUT',
      })
    }),
    documentApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/document/${id}/approved`,
        method: 'PUT',
      })
    }),
    documentStamp: builder.mutation({
      query: ({ id, type }) => ({
        url: `api/v1/hrms/document/${id}/stamp/${type}`,
        method: 'PUT',
      })
    }),
  }),
})

export const {
  useDocumentListQuery,
  useDocumentViewQuery,
  useDocumentDetailQuery,
  useLazyDocumentGetBalanceQuery,
  useLazyDocumentEmployeeListQuery,
  useDocumentGenerateDetailMutation,
  useDocumentUploadMasterFileMutation,
  useDocumentDeleteMasterFileMutation,
  useDocumentCreateMutation,
  useDocumentExportCsvMutation,
  useLazyDocumentCategoryQuery,
  useDocumentCoordinateMutation,
  useDocumentExportExcelMutation,
  useDocumentGenerateMultipleMutation,
  useDocumentGenerateSingleMutation,
  useDocumentDeleteDetailSingleMutation,
  useDocumentDeleteDetailMultipleMutation,
  useDocumentPublishMutation,
  useDocumentApprovedMutation,
  useDocumentDeleteMutation,
  useDocumentStampMutation,
} = documentApi;
