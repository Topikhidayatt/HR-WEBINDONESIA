import { serialize } from '../../../utils/utils';
import { apiSliceRegional } from '../../../utils/mainApiQuery';

export const scheduleApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    scheduleList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/schedule?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    scheduleImportTemplate: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/schedule/template?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
    scheduleCreate: builder.mutation({
      query: (body) => ({
        url: `/api/v1/regional/schedule`,
        method: 'POST',
        body: body
      }),
    }),
    scheduleDelete: builder.mutation({
      query: (body) => ({
        url: `/api/v1/regional/schedule`,
        method: 'DELETE',
        body: body
      }),
    }),
    scheduleAssign: builder.mutation({
      query: ({ id, body }) => ({
        url: `/api/v1/regional/schedule/${id}`,
        method: 'PUT',
        body: body
      }),
    }),
    scheduleEmployeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/schedule/employees?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    scheduleExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/schedule/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    scheduleExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/schedule/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
    scheduleImport: builder.mutation({
      query: (body) => ({
        url: `/api/v1/regional/schedule/import`,
        method: 'PUT',
        body: body
      }),
    }),
  }),
})

export const {
  useScheduleListQuery,
  useScheduleCreateMutation,
  useScheduleAssignMutation,
  useScheduleDeleteMutation,
  useScheduleExportCsvMutation,
  useScheduleEmployeeListQuery,
  useScheduleExportExcelMutation,
  useLazyScheduleEmployeeListQuery,
  useLazyScheduleImportTemplateQuery,
  useScheduleImportMutation,
} = scheduleApi;