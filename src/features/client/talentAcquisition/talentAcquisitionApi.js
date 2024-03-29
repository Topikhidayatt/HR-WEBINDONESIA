import { serialize } from '../../../utils/Utils';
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
    talentAcquisitionExportCsv: builder.mutation({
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
  useTalentAcquisitionExportCsvMutation,
  useTalentAcquisitionExportExcelMutation,
} = talentAcquisitionApi;
