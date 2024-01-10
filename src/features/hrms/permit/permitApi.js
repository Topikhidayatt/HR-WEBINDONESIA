import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const permitApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    permitList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/permitRequest?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    permitTypeList: builder.query({
      query: () => ({
        url: `/api/v1/regional/permitRequest/type`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 3600,
    }),
    permitCommentList: builder.query({
      query: (leaveRequestId) => ({
        url: `/api/v1/regional/permitRequest/${leaveRequestId}/comment`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    permitCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/permitRequest`,
          method: 'POST',
          body: body
        };
      }
    }),
    permitUpdate: builder.mutation({
      query: ({ permitRequestId, body }) => {
        return {
          url: `api/v1/regional/permitRequest/${permitRequestId}`,
          method: 'PUT',
          body: body
        };
      }
    }),
    permitChecked: builder.mutation({
      query: ({ permitRequestId, note }) => {
        return {
          url: `api/v1/regional/permitRequest/${permitRequestId}/checked`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    permitApprove: builder.mutation({
      query: ({ permitRequestId, note }) => {
        return {
          url: `api/v1/regional/permitRequest/${permitRequestId}/approve`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    permitReject: builder.mutation({
      query: ({ permitRequestId, note }) => {
        return {
          url: `api/v1/regional/permitRequest/${permitRequestId}/reject`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    permitExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/permitRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    permitExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/permitRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),

  overrideExisting: true,
})

export const {
  usePermitListQuery,
  usePermitTypeListQuery,
  useLazyPermitTypeListQuery,
  useLazyPermitCommentListQuery,
  usePermitCreateMutation,
  usePermitUpdateMutation,
  usePermitCheckedMutation,
  usePermitApproveMutation,
  usePermitRejectMutation,
  usePermitExportExcelMutation,
  usePermitExportCsvMutation
} = permitApi;
