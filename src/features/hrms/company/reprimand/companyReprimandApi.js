import { serialize } from '@utils/utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const companyReprimandApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyReprimandList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyReprimand/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyReprimandCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyReprimand/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyReprimandUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyReprimand/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyReprimandDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyReprimand/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useCompanyReprimandListQuery,
    useLazyCompanyReprimandListQuery,
    useCompanyReprimandCreateMutation,
    useCompanyReprimandUpdateMutation,
    useCompanyReprimandDeleteMutation
} = companyReprimandApi;
