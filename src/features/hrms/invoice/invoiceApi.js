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
    invoiceCreate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/invoice/${id}`,
        method: 'POST',
      })
    }),
  }),
})

export const {
  useLazyInvoiceListQuery,
  useInvoiceCreateMutation
} = InvoiceApi;