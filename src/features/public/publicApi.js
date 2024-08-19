import { apiSliceHrms } from '@utils/mainApiQuery';

export const publicApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        payslipView: builder.query({
            query: (id) => ({
                url: `/api/v1/payslip/${id}`,
            }),
            transformResponse: (response) => response.data,
        }),
    }),
})

export const {
    usePayslipViewQuery,
} = publicApi;