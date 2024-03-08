import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const companyTaxApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyTaxView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyTax/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyTaxUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyTax/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyTaxViewQuery,
    useCompanyTaxUpdateMutation,
} = companyTaxApi;
