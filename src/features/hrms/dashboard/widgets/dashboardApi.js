import { apiSliceHrms } from "../../../../utils/mainApiQuery";

export const dashboardApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        dashboardData: builder.query({
            query: (type) => ({
                url: `/api/v1/hrms/dashboard/${type}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 2000,
        }),

    })
})

export const {
    useDashboardDataQuery,
} = dashboardApi;