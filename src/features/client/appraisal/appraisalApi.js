import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const appraisalApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        appraisalList: builder.query({
            query: (filters) => ({
                url: `/api/v1/company/appraisal?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        appraisalView: builder.query({
            query: (id) => ({
                url: `/api/v1/company/appraisal/${(id)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        appraisalExport: builder.mutation({
            query: ({ filters, type }) => ({
                url: `/api/v1/company/appraisal/${type}/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
            keepUnusedDataFor: 0,
        }),
    }),
})

export const {
    useAppraisalListQuery,
    useAppraisalViewQuery,
    useAppraisalExportMutation,
} = appraisalApi;