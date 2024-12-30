import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const branchApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        branchList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/branch/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        branchCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/branch/${id}`,
                method: 'POST',
                body: body
            })
        }),
        branchUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/branch/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        branchDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/branch/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useBranchListQuery,
    useLazyBranchListQuery,
    useBranchCreateMutation,
    useBranchUpdateMutation,
    useBranchDeleteMutation
} = branchApi;
