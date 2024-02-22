import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const UserApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 20, // Seconds
		userList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/user?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		userCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/user`,
				method: 'POST',
				body: body
			})
		}),
	}),
})

export const {
	useUserListQuery,
	useUserCreateMutation
} = UserApi;