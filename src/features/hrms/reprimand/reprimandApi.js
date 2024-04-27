import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const reprimandApis = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    reprimandList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/reprimandRequest?${serialize(filters)}`,
        keepUnusedDataFor: 0,
      }),
      transformResponse: (response) => response.data,
    }),
    reprimandExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/reprimandRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    reprimandExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/reprimandRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useReprimandListQuery,
  useReprimandExportExcelMutation,
  useReprimandExportCsvMutation
} = reprimandApis;
