import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const RecapitulationApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    recapitulationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/recapitulation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/hrms/recapitulation`,
        method: 'POST',
        body
      }),
      transformResponse: (response) => response.data,
    }),
    recapitulationAddBranch: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/recapitulation/${id}/branch`,
        method: 'POST',
        body
      }),
    }),
    recapitulationView: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/recapitulation/${id}?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationDetail: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/recapitulation/${id}/detail?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    recapitulationChecked: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/recapitulation/${id}/checked`,
        method: 'PUT',
      })
    }),
    recapitulationApproved: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/recapitulation/${id}/approved`,
        method: 'PUT',
      })
    }),
    recapitulationBranchCorrection: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/recapitulation/${id}/correction`,
        method: 'PUT',
        body
      })
    }),
    recapitulationCheckPeriode: builder.query({
      query: ({ periode, company }) => ({
        url: `/api/v1/hrms/recapitulation/${periode}/${company}/check`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),

})

export const {
  useRecapitulationListQuery,
  useLazyRecapitulationListQuery,
  useRecapitulationCreateMutation,
  useRecapitulationAddBranchMutation,
  useRecapitulationViewQuery,
  useRecapitulationDetailQuery,
  useRecapitulationCheckedMutation,
  useRecapitulationApprovedMutation,
  useRecapitulationBranchCorrectionMutation,
  useLazyRecapitulationCheckPeriodeQuery,
} = RecapitulationApi;