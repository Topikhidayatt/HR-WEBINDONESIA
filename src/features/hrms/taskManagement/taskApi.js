import { apiSliceHrms } from "../../../utils/mainApiQuery";
import { serialize } from "../../../utils/utils";

export const taskApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        taskList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/tasklist?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0, // Seconds
        }),
        createTask: builder.mutation({
            query: (data) => ({
                url: `/api/v1/hrms/tasklist`,
                method: "POST",
                body: data,
            }),
        }),
        taskView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/tasklist/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0, // Seconds
        }),
        taskUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/hrms/tasklist/${id}`,
                method: "PUT",
                body: body,
            }),
        }),
        taskAddActivity: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/hrms/tasklist/${id}/activity`,
                method: "POST",
                body: body,
            }),
        }),
        taskDelete: builder.mutation({
            query: (id) => ({
                url: `/api/v1/hrms/tasklist/${id}`,
                method: "DELETE",
            }),
        }),
        taskExport: builder.mutation({
            query: ({ filters, format }) => ({
                url: `/api/v1/hrms/tasklist/${format}/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
    }),
})

export const {
    useTaskListQuery,
    useCreateTaskMutation,
    useTaskViewQuery,
    useTaskUpdateMutation,
    useTaskAddActivityMutation,
    useTaskExportMutation,
    useTaskDeleteMutation,
} = taskApi;