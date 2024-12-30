import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const bankApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		bankList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/bank?${serialize(filters)}`,
			}),
			keepUnusedDataFor: 0, // Seconds
			transformResponse: (response) => response.data,
		}),
		bankCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/bank`,
				method: 'POST',
				body: body
			})
		}),
		bankEdit: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/bank/${id}`,
				method: 'PUT',
				body: body
			})
		}),
		bankDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/bank/${id}`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useBankListQuery,
	useLazyBankListQuery,
	useBankCreateMutation,
	useBankEditMutation,
	useBankDeleteMutation,
} = bankApi;