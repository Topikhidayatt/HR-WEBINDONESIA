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
  }),
})

export const {
  useLazyPrainvoiceListQuery,
  usePrainvoiceDetailHeaderQuery,
  usePrainvoiceDetailDataQuery,
} = PrainvoiceApi;