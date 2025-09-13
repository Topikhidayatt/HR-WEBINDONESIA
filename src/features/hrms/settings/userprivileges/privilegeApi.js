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

		// Separate Access
		privilegeSeparateAccessIndex: builder.query({
			query: ({ id, code }) => ({
				url: `/api/v1/hrms/privilege/override-access/${id}/${code}`,
			}),
			transformResponse: (response) => response.data,
		}),
		privilegeSeparateAccessUpdate: builder.mutation({
			query: ({ id, body }) => ({
				url: `/api/v1/hrms/privilege/override-access/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		privilegeSeparateAccessCreate: builder.mutation({
			query: (body) => ({
				url: `/api/v1/hrms/privilege/override-access`,
				method: 'POST',
				body: body
			})
		}),
		privilegeSeparateAccessDelete: builder.mutation({
			query: (id) => ({
				url: `/api/v1/hrms/privilege/override-access/${id}`,
				method: 'DELETE',
			})
		}),
		privilegeSeparateAccessCompany: builder.query({
			query: ({id, filters}) => {
				console.log('ID', id)
				return ({
					url: `/api/v1/hrms/privilege/override-access/company/${id}?${serialize(filters)}`,
				});
			},
			transformResponse: (response) => response.data,
		}),
	}),
})

export const {
	usePrivilegeListQuery,
	usePrivilegeViewQuery,
	usePrivilegeCreateMutation,
	usePrivilegeUpdateMutation,
	usePrivilegeDeleteMutation,
	useLazyPrivilegeSeparateAccessIndexQuery,
	usePrivilegeSeparateAccessUpdateMutation,
	usePrivilegeSeparateAccessCreateMutation,
	usePrivilegeSeparateAccessDeleteMutation,
	useLazyPrivilegeSeparateAccessCompanyQuery,
} = privilegeApi;