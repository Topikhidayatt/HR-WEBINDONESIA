import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const appraisalApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        appraisalList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/appraisal?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        appraisalView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/appraisal/${(id)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        appraisalExport: builder.mutation({
            query: ({ filters, type }) => ({
                url: `/api/v1/hrms/appraisal/${type}/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
        appraisalCreate: builder.mutation({
            query: (body) => ({
                url: `api/v1/hrms/appraisal`,
                method: 'POST',
                body: body
            })
        }),
        appraisalSave: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/appraisal/${id}/save`,
                method: 'PUT',
                body: body
            })
        }),
        appraisalApproval: builder.mutation({
            query: ({ id, type }) => ({
                url: `api/v1/hrms/appraisal/${id}/${type}`,
                method: 'PUT',
            })
        }),
    }),
})

export const {
    useAppraisalListQuery,
    useAppraisalViewQuery,
    useAppraisalSaveMutation,
    useAppraisalExportMutation,
    useAppraisalCreateMutation,
    useAppraisalApprovalMutation,
} = appraisalApi;