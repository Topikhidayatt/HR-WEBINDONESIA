import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const  companyAbsenceDeductionApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyAbsenceDeductionView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyAbsenceDeduction/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyAbsenceDeductionUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyAbsenceDeduction/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyAbsenceDeductionViewQuery,
    useCompanyAbsenceDeductionUpdateMutation
} =  companyAbsenceDeductionApi;
