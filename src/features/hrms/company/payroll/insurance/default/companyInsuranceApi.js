import { serialize } from '../../../../../../utils/utils';
import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const companyInsuranceApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyInsuranceList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyInsurance/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyInsuranceCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyInsurance/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyInsuranceUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyInsurance/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyInsuranceDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyInsurance/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useLazyCompanyInsuranceListQuery,
    useCompanyInsuranceListQuery,
    useCompanyInsuranceCreateMutation,
    useCompanyInsuranceUpdateMutation,
    useCompanyInsuranceDeleteMutation
} = companyInsuranceApi;
