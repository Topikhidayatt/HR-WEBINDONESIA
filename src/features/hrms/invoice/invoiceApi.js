import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const InvoiceApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    invoiceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/invoice?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    invoiceView: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/invoice/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    invoiceCreate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/invoice/${id}`,
        method: 'POST',
      }),
      transformResponse: (response) => response.data,
    }),
    invoicePublish: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/invoice/${id}/publish`,
        method: 'PUT',
      })
    }),
    invoiceChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/invoice/${id}/checked`,
        method: 'PUT',
      })
    }),
    invoiceApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/invoice/${id}/approved`,
        method: 'PUT',
      })
    }),
  }),
})

export const {
  useInvoiceListQuery,
  useLazyInvoiceListQuery,
  useInvoiceViewQuery,
  useInvoiceCreateMutation,
  useInvoicePublishMutation,
  useInvoiceCheckedMutation,
  useInvoiceApprovedMutation,
} = InvoiceApi;