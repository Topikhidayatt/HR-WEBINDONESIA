import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const requestEmployeeApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    requestEmployeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/requestEmployee?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    requestEmployeeExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/requestEmployee/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    requestEmployeeExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/requestEmployee/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
  overrideExisting: true,
})

export const {
  useRequestEmployeeListQuery,
  useRequestEmployeeExportCsvMutation,
  useRequestEmployeeExportExcelMutation,
} = requestEmployeeApi;
