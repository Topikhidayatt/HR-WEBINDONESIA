import { serialize } from '../../../utils/Utils';
import { apiSliceRegional } from '../../../utils/mainApiQuery';

export const overtimeApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    overtimeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/overtimeRequest?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    overtimeView: builder.query({
      query: (id) => ({
        url: `/api/v1/regional/overtimeRequest/${id}`,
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
      query: ({ overtimeRequestId, note }) => ({
        url: `api/v1/regional/overtimeRequest/${overtimeRequestId}/checked`,
        method: 'PUT',
        body: {
          note
        }
      })
    }),
    overtimeApprove: builder.mutation({
      query: ({ overtimeRequestId, note }) => ({
        url: `api/v1/regional/overtimeRequest/${overtimeRequestId}/approve`,
        method: 'PUT',
        body: {
          note
        }
      })
    }),
    overtimeReject: builder.mutation({
      query: ({ overtimeRequestId, note }) => ({
        url: `api/v1/regional/overtimeRequest/${overtimeRequestId}/reject`,
        method: 'PUT',
        body: {
          note
        }
      })
    }),
    overtimeCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/regional/overtimeRequest`,
        method: 'POST',
        body: body
      })
    }),
    overtimeUpdate: builder.mutation({
      query: ({ overtimeRequestId, body }) => ({
        url: `api/v1/regional/overtimeRequest/${overtimeRequestId}`,
        method: 'PUT',
        body: body
      })
    }),
    overtimeExportExcel: builder.mutation({
      query: (filters) => ({
        url: `api/v1/regional/overtimeRequest/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    overtimeExportCsv: builder.mutation({
      query: (filters) => ({
        url: `api/v1/regional/overtimeRequest/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useOvertimeListQuery,
  useLazyOvertimeViewQuery,
  useLazyOvertimeCommentListQuery,
  useOvertimeApproveMutation,
  useOvertimeRejectMutation,
  useOvertimeCheckedMutation,
  useOvertimeCreateMutation,
  useOvertimeUpdateMutation,
  useOvertimeExportExcelMutation,
  useOvertimeExportCsvMutation
} = overtimeApi;