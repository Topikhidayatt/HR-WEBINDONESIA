import { serialize } from '../../../../../../utils/utils';
import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const companyManagementFeeBranchApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyManagementFeeBranchList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyManagementFeeBranch/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyManagementFeeBranchCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyManagementFeeBranch/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyManagementFeeBranchUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyManagementFeeBranch/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyManagementFeeBranchDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyManagementFeeBranch/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useCompanyManagementFeeBranchListQuery,
    useCompanyManagementFeeBranchCreateMutation,
    useCompanyManagementFeeBranchUpdateMutation,
    useCompanyManagementFeeBranchDeleteMutation
} = companyManagementFeeBranchApi;
