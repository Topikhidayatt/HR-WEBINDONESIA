import { serialize } from '../../../utils/utils';
import { apiSliceCompany } from '../../../utils/mainApiQuery';

export const transferApi = apiSliceCompany.injectEndpoints({
  endpoints: builder => ({
    transferList: builder.query({
      query: (filters) => ({
        url: `/api/v1/company/transfer?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    transferView: builder.query({
      query: (id) => ({
        url: `/api/v1/company/transfer/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    transferCreate: builder.mutation({
      query: (body) => ({
        url: `/api/v1/company/transfer`,
        method: 'POST',
        body: body
      }),
      keepUnusedDataFor: 0,
    }),
    transferExport: builder.mutation({
      query: ({ filters, type }) => ({
        url: `/api/v1/company/transfer/${type}/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    transferChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/company/transfer/${id}/checked`,
        method: 'PUT',
      })
    }),
    transferApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/company/transfer/${id}/approved`,
        method: 'PUT',
      })
    }),
  })
});

export const {
  useTransferListQuery,
  useTransferViewQuery,
  useTransferCreateMutation,
  useTransferExportMutation,
  useTransferCheckedMutation,
  useTransferApprovedMutation,
} = transferApi;