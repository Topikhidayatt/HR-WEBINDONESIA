import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 20, // Seconds
		ticketSupportList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/ticketSupport?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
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
	useTicketSupportExportCsvMutation,
	useTicketSupportExportExcelMutation,
} = employeeApi;