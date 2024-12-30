import { serialize } from '../../../utils/utils';
import { apiSliceCompany } from '../../../utils/mainApiQuery';

export const PrainvoiceApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        prainvoiceList: builder.query({
            query: (filters) => ({
                url: `/api/v1/company/prainvoice?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        prainvoiceDetailHeader: builder.query({
            query: (id) => ({
                url: `/api/v1/company/prainvoice/${id}/headers`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        prainvoiceDetailData: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/company/prainvoice/${id}/data?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        prainvoiceChecked: builder.mutation({
            query: (id) => ({
                url: `api/v1/company/prainvoice/${id}/checked`,
                method: 'PUT',
            })
        }),
        prainvoiceApproved: builder.mutation({
            query: (id) => ({
                url: `api/v1/company/prainvoice/${id}/approved`,
                method: 'PUT',
            })
        }),
    }),
})

export const {
    useLazyPrainvoiceListQuery,
    usePrainvoiceListQuery,
    usePrainvoiceDetailDataQuery,
    usePrainvoiceDetailHeaderQuery,
    usePrainvoiceCheckedMutation,
    usePrainvoiceApprovedMutation
} = PrainvoiceApi;