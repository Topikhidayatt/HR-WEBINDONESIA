import { serialize } from '../../../utils/utils';
import { apiSliceCompany } from '../../../utils/mainApiQuery';

export const InvoiceApi = apiSliceCompany.injectEndpoints({
  endpoints: builder => ({
    invoiceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/company/invoice?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    invoiceView: builder.query({
      query: (id) => ({
        url: `/api/v1/company/invoice/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    invoiceChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/company/invoice/${id}/checked`,
        method: 'PUT',
      })
    }),
    invoiceApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/company/invoice/${id}/approved`,
        method: 'PUT',
      })
    }),
  }),
})

export const {
  useInvoiceListQuery,
  useInvoiceViewQuery,
  useInvoiceCheckedMutation,
  useInvoiceApprovedMutation,
} = InvoiceApi;