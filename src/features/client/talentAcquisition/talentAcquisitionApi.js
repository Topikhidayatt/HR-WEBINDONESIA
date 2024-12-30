import { serialize } from '../../../utils/utils';
import { apiSliceCompany } from '../../../utils/mainApiQuery';

export const talentAcquisitionApi = apiSliceCompany.injectEndpoints({
  endpoints: builder => ({
    talentAcquisitionList: builder.query({
      query: (filters) => ({
        url: `/api/v1/company/talentAcquisition?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    talentAcquisitionView: builder.query({
      query: (id) => ({
        url: `/api/v1/company/talentAcquisition/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    talentAcquisitionApproval: builder.mutation({
      query: ({ id, type }) => ({
        url: `api/v1/company/talentAcquisition/${id}/${type}`,
        method: 'PUT',
      })
    }),
    talentAcquisitionExport: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/company/talentAcquisition/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    talentAcquisitionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/company/talentAcquisition/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useTalentAcquisitionListQuery,
  useTalentAcquisitionViewQuery,
  useTalentAcquisitionExportMutation,
  useTalentAcquisitionApprovalMutation,
} = talentAcquisitionApi;
