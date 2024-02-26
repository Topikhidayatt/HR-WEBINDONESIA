import { serialize } from '../../../../utils/Utils';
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
		privilegeCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/privilege`,
				method: 'POST',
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
	usePrivilegeCreateMutation,
	usePrivilegeDeleteMutation,
} = privilegeApi;