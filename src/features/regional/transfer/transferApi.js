import { serialize } from '../../../utils/Utils';
import { apiSliceRegional } from '../../../utils/mainApiQuery';

export const transferApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    transferList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/transfer?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    transferView: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/transfer/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    transferCreate: builder.mutation({
      query: (body) => ({
        url: `/api/v1/regional/transfer`,
        method: 'POST',
        body: body
      }),
      keepUnusedDataFor: 0,
    }),
    transferExport: builder.mutation({
      query: ({ filters, type }) => ({
        url: `/api/v1/regional/transfer/${type}/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    transferChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/transfer/${id}/checked`,
        method: 'PUT',
      })
    }),
    transferApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/transfer/${id}/approved`,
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