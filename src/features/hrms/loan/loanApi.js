import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

const loanApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		loanList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/loan?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		loanExportExcel: builder.mutation({
			query: (filters) => ({
				url: `api/v1/hrms/loan/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		loanExportCsv: builder.mutation({
			query: (filters) => ({
				url: `api/v1/hrms/loan/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		loanCommentList: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/loan/${id}/comment`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		loanChecked: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/loan/${id}/checked`,
				method: 'PUT',
				body: body
			})
		}),
		loanApprove: builder.mutation({
			query: ({ id, note }) => ({
				url: `api/v1/hrms/loan/${id}/approve`,
				method: 'PUT',
				body: {
					note
				}
			})
		}),
		loanReject: builder.mutation({
			query: ({ id, note }) => ({
				url: `api/v1/hrms/loan/${id}/reject`,
				method: 'PUT',
				body: {
					note
				}
			})
		}),
	})
})

export const {
	useLoanListQuery,
	useLoanExportCsvMutation,
	useLoanExportExcelMutation,
	useLoanApproveMutation,
	useLoanCheckedMutation,
	useLoanRejectMutation,
	useLazyLoanCommentListQuery
} = loanApi;