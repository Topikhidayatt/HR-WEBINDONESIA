import { serialize } from '../../../../../utils/Utils';
import { apiSliceHrms } from '../../../../../utils/mainApiQuery';

export const companyPermitApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyPermitList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/companyPermit/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyPermitCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyPermit/${id}`,
                method: 'POST',
                body: body
            })
        }),
        companyPermitUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyPermit/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyPermitDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyPermit/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    useCompanyPermitListQuery,
    useLazyCompanyPermitListQuery,
    useCompanyPermitCreateMutation,
    useCompanyPermitUpdateMutation,
    useCompanyPermitDeleteMutation
} = companyPermitApi;
