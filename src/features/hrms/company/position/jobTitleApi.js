import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const jobTitleApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        jobTitleList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/position/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        jobTitleCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/position/${id}`,
                method: 'POST',
                body: body
            })
        }),
        jobTitleUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/position/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        jobTitleDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/position/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useJobTitleListQuery,
    useJobTitleCreateMutation,
    useJobTitleUpdateMutation,
    useJobTitleDeleteMutation
} = jobTitleApi;
