import { apiSliceHrms } from "../../../../../utils/mainApiQuery";

export const employeeLocationApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        employeeLocationList: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/employeeLocation/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        employeeLocationCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/employeeLocation/${id}`,
                method: 'POST',
                body: body
            })
        }),
        employeeLocationUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/employeeLocation/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        employeeLocationDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/employeeLocation/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useEmployeeLocationListQuery,
    useEmployeeLocationCreateMutation,
    useEmployeeLocationUpdateMutation,
    useEmployeeLocationDeleteMutation,
} = employeeLocationApi;
