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
  })
})

export const {
  useTalentAcquisitionListQuery,
  useTalentAcquisitionExportCsvMutation,
  useTalentAcquisitionExportExcelMutation,
} = talentAcquisitionApi;
