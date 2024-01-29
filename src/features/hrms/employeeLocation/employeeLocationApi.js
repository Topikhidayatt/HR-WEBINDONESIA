import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    keepUnusedDataFor: 20, // Seconds
    employeeLocationList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeLocation?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeLocationExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeLocation/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    employeeLocationExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/hrms/employeeLocation/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useEmployeeLocationListQuery,
  useEmployeeLocationExportCsvMutation,
  useEmployeeLocationExportExcelMutation,
} = employeeApi;