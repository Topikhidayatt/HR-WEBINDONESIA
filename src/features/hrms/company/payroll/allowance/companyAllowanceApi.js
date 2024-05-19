import { serialize } from '../../../../../utils/Utils';
import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const companyAllowanceApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyAllowanceList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyAllowance/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyAllowanceCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyAllowance/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyAllowanceUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyAllowance/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyAllowanceDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyAllowance/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useCompanyAllowanceListQuery,
    useLazyCompanyAllowanceListQuery,
    useCompanyAllowanceCreateMutation,
    useCompanyAllowanceUpdateMutation,
    useCompanyAllowanceDeleteMutation
} = companyAllowanceApi;
