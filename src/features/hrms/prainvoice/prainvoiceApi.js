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
  }),
})

export const {
  useLazyPrainvoiceListQuery
} = PrainvoiceApi;