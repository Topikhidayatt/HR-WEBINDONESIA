import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const privilegeApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 20, // Seconds
		privilegeList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/privilege?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		privilegeView: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/privilege/${filters}`,
			}),
			transformResponse: (response) => response.data,
		}),
		privilegeCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/privilege`,
				method: 'POST',
				body: body
			})
		}),
		privilegeUpdate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/privilege/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		privilegeDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/privilege/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	usePrivilegeListQuery,
	usePrivilegeViewQuery,
	usePrivilegeCreateMutation,
	usePrivilegeUpdateMutation,
	usePrivilegeDeleteMutation,
} = privilegeApi;