import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const groupApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		groupList: builder.query({
			query: ({ id, filters }) => ({
				url: `/api/v1/hrms/group/${id}?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		groupCreate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/group/${id}`,
				method: 'POST',
				body: body
			})
		}),
		groupUpdate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/group/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		groupDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/group/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useGroupListQuery,
	useLazyGroupListQuery,
	useGroupCreateMutation,
	useGroupUpdateMutation,
	useGroupDeleteMutation
} = groupApi;
