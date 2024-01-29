import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const formApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		formList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/form?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		formView: builder.query({
			query: (id) => ({
				url: `api/v1/hrms/form/${id}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		formCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/form`,
				method: 'POST',
				body: body
			})
		}),
		formFormUpdate: builder.mutation({
			query: ({id, body}) => ({
				url: `api/v1/hrms/form/${id}/form`,
				method: 'PUT',
				body: body
			})
		}),
		formDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/form/${id}`,
				method: 'DELETE',
			})
		}),
	})
})

export const {
	useFormListQuery,
	useFormViewQuery,
	useFormFormUpdateMutation,
	useFormCreateMutation,
	useFormDeleteMutation
} = formApi;