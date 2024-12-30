import { serialize } from '../../../../../../utils/utils';
import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const companyInsuranceGroupApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyInsuranceGroupList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyInsuranceGroup/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyInsuranceGroupCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyInsuranceGroup/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyInsuranceGroupUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyInsuranceGroup/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyInsuranceGroupDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyInsuranceGroup/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useCompanyInsuranceGroupListQuery,
    useCompanyInsuranceGroupCreateMutation,
    useCompanyInsuranceGroupUpdateMutation,
    useCompanyInsuranceGroupDeleteMutation
} = companyInsuranceGroupApi;
