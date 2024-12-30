import { serialize } from '../../../../../utils/utils';
import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const subBranchApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        subBranchList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/subbranch/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        subBranchCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/subbranch/${id}`,
                method: 'POST',
                body: body
            })
        }),
        subBranchUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/subbranch/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        subBranchDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/subbranch/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useSubBranchListQuery,
    useSubBranchCreateMutation,
    useSubBranchUpdateMutation,
    useSubBranchDeleteMutation
} = subBranchApi;
