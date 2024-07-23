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
    talentAcquisitionExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/talentAcquisition/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    talentAcquisitionExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/talentAcquisition/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useTalentAcquisitionListQuery,
  useTalentAcquisitionViewApiQuery,
  useTalentAcquisitionCreateMutation,
  useTalentAcquisitionExportCsvMutation,
  useTalentAcquisitionExportExcelMutation,
} = talentAcquisitionApi;
