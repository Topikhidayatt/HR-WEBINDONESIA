import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const talentAcquisitionApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    talentAcquisitionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/talentAcquisition?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    candidateList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/talentAcquisition/candidates?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    talentAcquisitionAddCandidate: builder.mutation({
      query: ({ id, body }) => ({
        url: `api/v1/hrms/talentAcquisition/${id}/candidates`,
        method: 'POST',
        body: body
      })
    }),
    talentAcquisitionDeleteCandidate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/talentAcquisition/${id}/candidates`,
        method: 'DELETE',
      })
    }),
    talentAcquisitionViewApi: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/talentAcquisition/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    talentAcquisitionExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/talentAcquisition/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    talentAcquisitionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/talentAcquisition/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    talentAcquisitionMoveToOnboarding: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/talentAcquisition/${id}/moveToOnboarding`,
        method: 'POST'
      })
    })
  })
})

export const {
  useLazyCandidateListQuery,
  useTalentAcquisitionListQuery,
  useTalentAcquisitionViewApiQuery,
  useTalentAcquisitionExportCsvMutation,
  useTalentAcquisitionExportExcelMutation,
  useTalentAcquisitionAddCandidateMutation,
  useTalentAcquisitionDeleteCandidateMutation,
  useTalentAcquisitionMoveToOnboardingMutation,
} = talentAcquisitionApi;
