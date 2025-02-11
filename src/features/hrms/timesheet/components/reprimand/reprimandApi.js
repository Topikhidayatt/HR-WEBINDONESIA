import { apiSliceHrms } from "../../../../../utils/mainApiQuery";

export const reprimandApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        reprimandList: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/reprimand/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        reprimandCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/reprimand/${id}`,
                method: 'POST',
                body: body
            })
        }),
        reprimandUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/reprimand/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        reprimandDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/reprimand/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useReprimandListQuery,
    useLazyReprimandListQuery,
    useReprimandCreateMutation,
    useReprimandUpdateMutation,
    useReprimandDeleteMutation,
} = reprimandApi;
