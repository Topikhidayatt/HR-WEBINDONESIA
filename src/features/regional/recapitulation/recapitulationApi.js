import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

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
      query: (body) => {
        return {
          url: `api/v1/regional/recapitulation`,
          method: 'POST',
          body: body
        };
      }
    }),
    recapitulationGenerate: builder.mutation({
      query: (id) => ({
        url: `/api/v1/regional/recapitulation/${id}/generate`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationImport: builder.mutation({
      query: ({ id, body }) => {
        return {
          url: `api/v1/regional/recapitulation/${id}`,
          method: 'PUT',
          body: body
        };
      }
    }),
    recapitulationTemplate: builder.mutation({
      query: (id) => ({
        url: `/api/v1/regional/recapitulation/${id}/template`,
        responseHandler: (response) => response.blob(),
      }),
    }),
    recapitulationDelete: builder.mutation({
      query: (id) => {
        return {
          url: `api/v1/regional/recapitulation/${id}`,
          method: 'DELETE',
        };
      }
    }),
    recapitulationView: builder.query({
      query: ({ id, filters }) => {
        return ({
          url: `/api/v1/regional/recapitulation/${id}?${serialize(filters)}`,
        });
      },
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
  overrideExisting: true,
})

export const {
  useRecapitulationListQuery,
  useRecapitulationViewQuery,
  useRecapitulationCreateMutation,
  useRecapitulationDeleteMutation,
  useRecapitulationTemplateMutation,
  useRecapitulationGenerateMutation,
  useRecapitulationImportMutation
} = recapitulationApi;