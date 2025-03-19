import { apiSliceHrms } from "../../../utils/mainApiQuery";

export const subtaskApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        createSubtask: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/hrms/subtask/${id}`,
                method: "POST",
                body: body,
            }),
        }),
        subtaskView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/subtask/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0, // Seconds
        }),
        subtaskDelete: builder.mutation({
            query: (id) => ({
                url: `/api/v1/hrms/subtask/${id}`,
                method: "DELETE",
            }),
        }),
        subtaskAddActivity: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/hrms/subtask/${id}/activity`,
                method: "POST",
                body: body,
            }),
        }),
        subtaskUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/hrms/subtask/${id}`,
                method: "PUT",
                body: body,
            }),
        }),
    }),
})

export const {
    useCreateSubtaskMutation,
    useSubtaskViewQuery,
    useSubtaskDeleteMutation,
    useSubtaskAddActivityMutation,
    useSubtaskUpdateMutation,
} = subtaskApi;