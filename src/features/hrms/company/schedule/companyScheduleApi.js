import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const companyScheduleApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyScheduleView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companySchedule/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyScheduleUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companySchedule/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyScheduleViewQuery,
    useCompanyScheduleUpdateMutation,
} = companyScheduleApi;
