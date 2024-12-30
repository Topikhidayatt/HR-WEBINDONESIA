import { serialize } from '../../../../../../utils/utils';
import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const companyDeductionApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyDeductionList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyDeduction/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyDeductionCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyDeduction/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyDeductionUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyDeduction/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyDeductionDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyDeduction/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useCompanyDeductionListQuery,
    useLazyCompanyDeductionListQuery,
    useCompanyDeductionCreateMutation,
    useCompanyDeductionUpdateMutation,
    useCompanyDeductionDeleteMutation
} = companyDeductionApi;
