import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const ticketSupportApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		ticketSupportList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/ticketSupport?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		ticketSupportView: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/ticketSupport/${id}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		ticketSupportComment: builder.mutation({
			query: ({ id, body }) => ({
				url: `/api/v1/hrms/ticketSupport/${id}/comment`,
				method: 'POST',
				body: body,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		ticketSupportClose: builder.mutation({
			query: (id) => ({
				url: `/api/v1/hrms/ticketSupport/${id}/close`,
				method: 'PUT',
			}),
			transformResponse: (response) => response.data,
		}),
		ticketSupportConversation: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/ticketSupport/${id}/conversation`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		ticketSupportExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/ticketSupport/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		ticketSupportExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/ticketSupport/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useTicketSupportListQuery,
	useTicketSupportViewQuery,
	useTicketSupportCloseMutation,
	useTicketSupportCommentMutation,
	useTicketSupportConversationQuery,
	useTicketSupportExportCsvMutation,
	useTicketSupportExportExcelMutation,
} = ticketSupportApi;