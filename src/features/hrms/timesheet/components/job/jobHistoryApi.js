import { apiSliceHrms } from "../../../../../utils/mainApiQuery";

export const jobHistoryApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        jobHistoryList: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/employeeJobHistory/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        jobHistoryCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/employeeJobHistory/${id}`,
                method: 'POST',
                body: body
            })
        }),
        jobHistoryUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/employeeJobHistory/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        jobHistoryDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/employeeJobHistory/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useJobHistoryListQuery,
    useJobHistoryCreateMutation,
    useJobHistoryUpdateMutation,
    useJobHistoryDeleteMutation,
} = jobHistoryApi;
