import { serialize } from '../../../../../utils/Utils';
import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const companyLeaveApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        leaveMasterList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/leaveMaster?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyLeaveList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyLeave/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyLeaveCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyLeave/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyLeaveUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyLeave/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyLeaveDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyLeave/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useLeaveMasterListQuery,
    useCompanyLeaveListQuery,
    useLazyLeaveMasterListQuery,
    useLazyCompanyLeaveListQuery,
    useCompanyLeaveCreateMutation,
    useCompanyLeaveUpdateMutation,
    useCompanyLeaveDeleteMutation
} = companyLeaveApi;
