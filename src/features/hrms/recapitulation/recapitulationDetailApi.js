

import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const recapitulationDetail = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        recapitulationDetail: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/recapitulation/detail/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        recapitulationGenerate: builder.mutation({
            query: (id) => ({
                url: `/api/v1/hrms/recapitulation/detail/${id}/generate`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        recapitulationImport: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/recapitulation/detail/${id}/import`,
                method: 'PUT',
                body: body
            })
        }),
        recapitulationTemplate: builder.mutation({
            query: (id) => ({
                url: `/api/v1/hrms/recapitulation/detail/${id}/template`,
                responseHandler: (response) => response.blob(),
            }),
        }),
        recapitulationDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/recapitulation/detail/${id}`,
                method: 'DELETE',
            })
        }),
        recapitulationPublish: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/recapitulation/detail/${id}/publish`,
                method: 'PUT',
            })
        }),
    }),
})

export const {
    useRecapitulationDetailQuery,
    useRecapitulationGenerateMutation,
    useRecapitulationDeleteMutation,
    useRecapitulationImportMutation,
    useRecapitulationTemplateMutation,
    useRecapitulationPublishMutation,
} = recapitulationDetail;