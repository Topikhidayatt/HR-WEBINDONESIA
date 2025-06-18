import { apiSliceRegional } from "../../../utils/mainApiQuery";

export const subtaskApi = apiSliceRegional.injectEndpoints({
    endpoints: (builder) => ({
        createSubtask: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/regional/subtask/${id}`,
                method: "POST",
                body: body,
            }),
        }),
        subtaskView: builder.query({
            query: (id) => ({
                url: `/api/v1/regional/subtask/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0, // Seconds
        }),
        subtaskDelete: builder.mutation({
            query: (id) => ({
                url: `/api/v1/regional/subtask/${id}`,
                method: "DELETE",
            }),
        }),
        subtaskAddActivity: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/regional/subtask/${id}/activity`,
                method: "POST",
                body: body,
            }),
        }),
        subtaskUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/regional/subtask/${id}`,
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