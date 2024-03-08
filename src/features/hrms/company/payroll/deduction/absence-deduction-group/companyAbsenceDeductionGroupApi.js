import { apiSliceHrms } from '../../../../../../utils/mainApiQuery';

export const companyOvertimeApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyAbsenceDeductionGroupView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyAbsenceDeductionGroup/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyAbsenceDeductionGroupUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyAbsenceDeductionGroup/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    }),
})

export const {
    useCompanyAbsenceDeductionGroupViewQuery,
    useCompanyAbsenceDeductionGroupUpdateMutation,
} = companyOvertimeApi;
