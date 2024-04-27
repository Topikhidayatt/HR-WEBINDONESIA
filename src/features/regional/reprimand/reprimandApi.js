import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const reprimandApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    reprimandList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/reprimandRequest?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    reprimandTypeList: builder.query({
      query: () => ({
        url: `/api/v1/regional/reprimandRequest/type`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 3600,
    }),
    reprimandCommentList: builder.query({
      query: (leaveRequestId) => ({
        url: `/api/v1/regional/reprimandRequest/${leaveRequestId}/comment`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    reprimandCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/reprimandRequest`,
          method: 'POST',
          body: body
        };
      }
    }),
    reprimandUpdate: builder.mutation({
      query: ({ reprimandRequestId, body }) => {
        return {
          url: `api/v1/regional/reprimandRequest/${reprimandRequestId}`,
          method: 'PUT',
          body: body
        };
      }
    }),
    reprimandChecked: builder.mutation({
      query: ({ reprimandRequestId, note }) => {
        return {
          url: `api/v1/regional/reprimandRequest/${reprimandRequestId}/checked`,
          method: 'PUT',
          body: {
            note
          }
        };
      }
    }),
    reprimandApprove: builder.mutation({
      query: ({ reprimandRequestId, note }) => {
        return {
          url: `api/v1/regional/reprimandRequest/${reprimandRequestId}/approve`,
          method: 'PUT',
          body: {
            note
          }
        };
      }
    }),
    reprimandReject: builder.mutation({
      query: ({ reprimandRequestId, note }) => {
        return {
          url: `api/v1/regional/reprimandRequest/${reprimandRequestId}/reject`,
          method: 'PUT',
          body: {
            note
          }
        };
      }
    }),
    reprimandExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/reprimandRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    reprimandExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/reprimandRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useReprimandListQuery,
  useReprimandTypeListQuery,
  useLazyReprimandTypeListQuery,
  useLazyReprimandCommentListQuery,
  useReprimandCreateMutation,
  useReprimandUpdateMutation,
  useReprimandCheckedMutation,
  useReprimandApproveMutation,
  useReprimandRejectMutation,
  useReprimandExportExcelMutation,
  useReprimandExportCsvMutation
} = reprimandApi;
