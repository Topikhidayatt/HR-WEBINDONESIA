import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const statusPtkpApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		statusPtkpList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/statusPtkp?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		statusPtkpCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/statusPtkp`,
				method: 'POST',
				body: body
			})
		}),
		statusPtkpEdit: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/statusPtkp/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		statusPtkpDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/statusPtkp/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useStatusPtkpListQuery,
	useStatusPtkpEditMutation,
	useStatusPtkpCreateMutation,
	useStatusPtkpDeleteMutation,
} = statusPtkpApi;