import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../utils/mainApiQuery';

export const leaveApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    leaveList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/leaveRequest?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
      keepUnusedDataFor: 0,
    }),
    leaveTypeList: builder.query({
      query: () => ({
        url: `/api/v1/regional/leaveRequest/type`,
      }),
      transformResponse: (response, meta, arg) => response.data,
      keepUnusedDataFor: 0,
    }),
    leaveCommentList: builder.query({
      query: (leaveRequestId) => ({
        url: `/api/v1/regional/leaveRequest/${leaveRequestId}/comment`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    leaveCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/regional/leaveRequest`,
        method: 'POST',
        body: body
      })
    }),
    leaveUpdate: builder.mutation({
      query: ({ leaveRequestId, body }) => ({
        url: `api/v1/regional/leaveRequest/${leaveRequestId}`,
        method: 'PUT',
        body: body
      })
    }),
    leaveChecked: builder.mutation({
      query: ({ leaveRequestId, note }) => ({
        url: `api/v1/regional/leaveRequest/${leaveRequestId}/checked`,
        method: 'PATCH',
        body: {
          note
        }
      })
    }),
    leaveApprove: builder.mutation({
      query: ({ leaveRequestId, note }) => ({
        url: `api/v1/regional/leaveRequest/${leaveRequestId}/approve`,
        method: 'PATCH',
        body: {
          note
        }
      })
    }),
    leaveReject: builder.mutation({
      query: ({ leaveRequestId, note }) => ({
        url: `api/v1/regional/leaveRequest/${leaveRequestId}/reject`,
        method: 'PATCH',
        body: {
          note
        }
      })
    }),
    leaveExportExcel: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/leaveRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
      keepUnusedDataFor: 0,
    }),
    leaveExportCsv: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/leaveRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
  }),
})

export const {
  useLeaveListQuery,
  useLeaveTypeListQuery,
  useLazyLeaveTypeListQuery,
  useLazyLeaveCommentListQuery,
  useLeaveCreateMutation,
  useLeaveUpdateMutation,
  useLeaveCheckedMutation,
  useLeaveApproveMutation,
  useLeaveRejectMutation,
  useLeaveExportExcelMutation,
  useLeaveExportCsvMutation
} = leaveApi;