import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const leaveApi = apiSlice.injectEndpoints({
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
      query: (overtimeRequestId) => ({
        url: `/api/v1/regional/leaveRequest/${overtimeRequestId}/comment`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    leaveCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/leaveRequest`,
          method: 'POST',
          body: body
        };
      }
    }),
    leaveUpdate: builder.mutation({
      query: ({ leaveRequestId, body }) => {
        return {
          url: `api/v1/regional/leaveRequest/${leaveRequestId}`,
          method: 'PUT',
          body: body
        };
      }
    }),
    leaveChecked: builder.mutation({
      query: ({ leaveRequestId, note }) => {
        return {
          url: `api/v1/regional/leaveRequest/${leaveRequestId}/checked`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    leaveApprove: builder.mutation({
      query: ({ leaveRequestId, note }) => {
        return {
          url: `api/v1/regional/leaveRequest/${leaveRequestId}/approve`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    leaveReject: builder.mutation({
      query: ({ leaveRequestId, note }) => {
        return {
          url: `api/v1/regional/leaveRequest/${leaveRequestId}/reject`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    })
  }),
})

export const {
  useLeaveListQuery,
  useLeaveTypeListQuery,
  useLazyLeaveCommentListQuery,
  useLeaveCreateMutation,
  useLeaveUpdateMutation,
  useLeaveCheckedMutation,
  useLeaveApproveMutation,
  useLeaveRejectMutation
} = leaveApi;