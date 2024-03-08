import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const companyOvertimeApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyOvertimeView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyOvertime/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyOvertimeUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyOvertime/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyOvertimeViewQuery,
    useCompanyOvertimeUpdateMutation,
} = companyOvertimeApi;
