import { serialize } from '../../../utils/Utils';
import { apiSliceRegional } from '../../../utils/mainApiQuery';

export const talentAcquisitionApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    talentAcquisitionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/talentAcquisition?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    talentAcquisitionViewApi: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/talentAcquisition/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    talentAcquisitionCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/regional/talentAcquisition`,
        method: 'POST',
        body: body
      })
    }),
    talentAcquisitionDelete: builder.mutation({
      query: (id) => ({
        url: `api/v1/regional/talentAcquisition/${id}`,
        method: 'DELETE',
      })
    }),
    talentAcquisitionApproval: builder.mutation({
      query: ({ id, type }) => ({
        url: `api/v1/regional/talentAcquisition/${id}/${type}`,
        method: 'PUT',
      })
    }),
    talentAcquisitionExport: builder.mutation({
      query: ({ type, filters }) => ({
        url: `/api/v1/regional/talentAcquisition/${type}/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useTalentAcquisitionListQuery,
  useTalentAcquisitionViewApiQuery,
  useTalentAcquisitionDeleteMutation,
  useTalentAcquisitionCreateMutation,
  useTalentAcquisitionApprovalMutation,
  useTalentAcquisitionExportMutation,
} = talentAcquisitionApi;
