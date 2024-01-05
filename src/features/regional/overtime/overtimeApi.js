import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const overtimeApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    overtimeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/overtimeRequest?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    overtimeCommentList: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/overtimeRequest/${id}/comment`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    overtimeChecked: builder.mutation({
      query: ({ overtimeRequestId, note }) => {
        return {
          url: `api/v1/regional/overtimeRequest/${overtimeRequestId}/checked`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    overtimeApprove: builder.mutation({
      query: ({ overtimeRequestId, note }) => {
        return {
          url: `api/v1/regional/overtimeRequest/${overtimeRequestId}/approve`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    overtimeReject: builder.mutation({
      query: ({ overtimeRequestId, note }) => {
        return {
          url: `api/v1/regional/overtimeRequest/${overtimeRequestId}/reject`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    }),
    createOvertime: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/overtimeRequest`,
          method: 'POST',
          body: body
        };
      }
    }),
    updateOvertime: builder.mutation({
      query: ({ overtimeRequestId, body }) => {
        return {
          url: `api/v1/regional/overtimeRequest/${overtimeRequestId}`,
          method: 'PUT',
          body: body
        };
      }
    })
  })
})

export const {
  useOvertimeListQuery,
  useLazyOvertimeCommentListQuery,
  useOvertimeApproveMutation,
  useOvertimeRejectMutation,
  useOvertimeCheckedMutation,
  useCreateOvertimeMutation,
  useUpdateOvertimeMutation
} = overtimeApi;