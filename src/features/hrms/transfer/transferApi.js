import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const transferApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    transferList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/transfer?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    transferView: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/transfer/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    transferExport: builder.mutation({
      query: ({ filters, type }) => ({
        url: `/api/v1/hrms/transfer/${type}/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
  })
});

export const {
  useTransferListQuery,
  useTransferViewQuery,
  useTransferExportMutation
} = transferApi;