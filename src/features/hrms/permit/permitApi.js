import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const permitApis = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    permitList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/permitRequest?${serialize(filters)}`,
        keepUnusedDataFor: 0,
      }),
      transformResponse: (response) => response.data,
    }),
    permitExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/permitRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    permitExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/permitRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  usePermitListQuery,
  usePermitExportExcelMutation,
  usePermitExportCsvMutation
} = permitApis;
