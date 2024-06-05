import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const holidayApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		holidayList: builder.query({
			query: () => ({
				url: `/api/v1/hrms/holiday`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 86400, // Seconds
		}),
		holidayView: builder.query({
			query: (year) => ({
				url: `/api/v1/hrms/holiday/${year}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		holidayCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/holiday`,
				method: 'POST',
				body: body
			})
		}),
		holidayEdit: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/holiday/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		holidayDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/holiday/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useHolidayListQuery,
	useHolidayViewQuery,
	useHolidayCreateMutation,
	useHolidayEditMutation,
	useHolidayDeleteMutation,
} = holidayApi;