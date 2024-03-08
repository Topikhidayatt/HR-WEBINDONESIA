import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const companyOvertimeApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyThrView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyThr/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyThrUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyThr/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyThrViewQuery,
    useCompanyThrUpdateMutation,
} = companyOvertimeApi;
