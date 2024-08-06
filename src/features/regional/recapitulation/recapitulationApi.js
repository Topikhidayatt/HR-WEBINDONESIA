import { serialize } from '../../../utils/Utils';
import { apiSliceRegional } from '../../../utils/mainApiQuery';

export const recapitulationApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    recapitulationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/recapitulation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/regional/recapitulation`,
        method: 'POST',
        body: body
      })
    }),
    recapitulationGenerate: builder.mutation({
      query: (id) => ({
        url: `/api/v1/regional/recapitulation/${id}/generate`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationImport: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/regional/recapitulation/${id}`,
        method: 'PUT',
        body: body
      })
    }),
    recapitulationTemplate: builder.mutation({
      query: (id) => ({
        url: `/api/v1/regional/recapitulation/${id}/template`,
        responseHandler: (response) => response.blob(),
      }),
    }),
    recapitulationDelete: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/recapitulation/${id}`,
        method: 'DELETE',
      })
    }),
    recapitulationView: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/regional/recapitulation/${id}?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationCheckPeriode: builder.query({
      query: (periode) => ({
        url: `/api/v1/regional/recapitulation/${periode}/check`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationPublish: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/recapitulation/${id}/publish`,
        method: 'PUT',
      })
    }),
    recapitulationChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/recapitulation/${id}/checked`,
        method: 'PUT',
      })
    }),
    recapitulationApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/recapitulation/${id}/approved`,
        method: 'PUT',
      })
    }),
    recapitulationReject: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/recapitulation/${id}/reject`,
        method: 'PUT',
      })
    }),
  })
})

export const {
  useRecapitulationListQuery,
  useRecapitulationViewQuery,
  useRecapitulationCreateMutation,
  useRecapitulationDeleteMutation,
  useRecapitulationTemplateMutation,
  useRecapitulationGenerateMutation,
  useRecapitulationImportMutation,
  useRecapitulationCheckedMutation,
  useRecapitulationPublishMutation,
  useRecapitulationApprovedMutation,
  useRecapitulationRejectMutation,
  useLazyRecapitulationCheckPeriodeQuery,
} = recapitulationApi;