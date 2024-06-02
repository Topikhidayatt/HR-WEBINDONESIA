import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const maritalStatusApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		maritalStatusList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/maritalStatus?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		maritalStatusCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/maritalStatus`,
				method: 'POST',
				body: body
			})
		}),
		maritalStatusEdit: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/maritalStatus/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		maritalStatusDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/maritalStatus/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useMaritalStatusListQuery,
	useMaritalStatusEditMutation,
	useMaritalStatusCreateMutation,
	useMaritalStatusDeleteMutation,
} = maritalStatusApi;