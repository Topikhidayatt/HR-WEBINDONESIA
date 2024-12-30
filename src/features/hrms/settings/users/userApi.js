import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const UserApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		userList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/user?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		userChangePassword: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/user/password`,
				method: 'PUT',
				body: body
			})
		}),
		userCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/user`,
				method: 'POST',
				body: body
			})
		}),
		userUpdate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/user/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		userDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/user/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useUserListQuery,
	useUserCreateMutation,
	useUserUpdateMutation,
	useUserDeleteMutation,
	useUserChangePasswordMutation,
} = UserApi;