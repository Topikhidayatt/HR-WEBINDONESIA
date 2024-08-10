import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const PrainvoiceApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    prainvoiceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/prainvoice?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    prainvoiceCreate: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/prainvoice/${id}`,
        method: 'POST',
        body: body
      }),
      transformResponse: (response) => response.data,
    }),
    prainvoiceGenerate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/prainvoice/${id}/generate`,
        method: 'POST',
      })
    }),
    prainvoiceTemplate: builder.mutation({
      query: (id) => ({
        url: `/api/v1/hrms/prainvoice/${id}/template`,
        responseHandler: (response) => response.blob(),
      }),
    }),
    prainvoiceImport: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/prainvoice/${id}/import`,
        method: 'PUT',
        body: body
      })
    }),
    prainvoiceDetailHeader: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/prainvoice/${id}/headers`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    prainvoiceDetailData: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/prainvoice/${id}/data?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    prainvoicePublish: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/prainvoice/${id}/publish`,
        method: 'PUT',
      })
    }),
    prainvoiceChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/prainvoice/${id}/checked`,
        method: 'PUT',
      })
    }),
    prainvoiceApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/prainvoice/${id}/approved`,
        method: 'PUT',
      })
    }),
    prainvoiceExportCsv: builder.mutation({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/prainvoice/csv/export/${id}?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    prainvoiceExportExcel: builder.mutation({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/prainvoice/excel/export/${id}?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    prainvoiceDelete: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/prainvoice/${id}`,
        method: 'DELETE',
      })
    }),
    prainvoiceAddNewEarning: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/prainvoice/${id}/earning`,
        method: 'POST',
        body: body
      }),
      transformResponse: (response) => response.data,
    }),
    prainvoiceEarningList: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/prainvoice/${id}/earning`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    prainvoiceEditEarning: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/prainvoice/${id}/earning`,
        method: 'PUT',
        body: body
      }),
      transformResponse: (response) => response.data,
    }),
    prainvoiceDeleteEarning: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/prainvoice/${id}/earning`,
        method: 'DELETE',
      }),
    }),
  }),
})

export const {
  usePrainvoiceListQuery,
  useLazyPrainvoiceListQuery,
  usePrainvoiceCreateMutation,
  usePrainvoiceDeleteMutation,
  usePrainvoiceImportMutation,
  usePrainvoicePublishMutation,
  usePrainvoiceCheckedMutation,
  usePrainvoiceDetailDataQuery,
  usePrainvoiceGenerateMutation,
  usePrainvoiceTemplateMutation,
  usePrainvoiceApprovedMutation,
  usePrainvoiceExportCsvMutation,
  usePrainvoiceDetailHeaderQuery,
  usePrainvoiceExportExcelMutation,
  usePrainvoiceAddNewEarningMutation,
  useLazyPrainvoiceEarningListQuery,
  usePrainvoiceEditEarningMutation,
  usePrainvoiceDeleteEarningMutation,
} = PrainvoiceApi;