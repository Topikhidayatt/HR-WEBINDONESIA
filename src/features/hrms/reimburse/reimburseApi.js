import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

const reimburseApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    reimburseList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/reimburse?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    reimburseExportExcel: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/reimburse/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    reimburseExportCsv: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/reimburse/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    reimburseCommentList: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/reimburse/${id}/comment`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    reimburseChecked: builder.mutation({
      query: ({ id, note }) => ({
        url: `api/v1/hrms/reimburse/${id}/checked`,
        method: 'PUT',
        body: {
          note,
        }
      })
    }),
    reimburseApprove: builder.mutation({
      query: ({ id, note }) => ({
        url: `api/v1/hrms/reimburse/${id}/approve`,
        method: 'PUT',
        body: {
          note
        }
      })
    }),
    reimburseReject: builder.mutation({
      query: ({ id, note }) => ({
        url: `api/v1/hrms/reimburse/${id}/reject`,
        method: 'PUT',
        body: {
          note
        }
      })
    }),
  })
})

export const {
  useReimburseListQuery,
  useReimburseExportCsvMutation,
  useReimburseExportExcelMutation,
  useReimburseApproveMutation,
  useReimburseCheckedMutation,
  useReimburseRejectMutation,
  useLazyReimburseCommentListQuery
} = reimburseApi;