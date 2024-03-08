import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const companyManagementFeeApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyManagementFeeView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyManagementFee/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyManagementFeeUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyManagementFee/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyManagementFeeViewQuery,
    useCompanyManagementFeeUpdateMutation
} = companyManagementFeeApi;
