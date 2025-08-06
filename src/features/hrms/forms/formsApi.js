import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const formApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		formTagList: builder.query({
			query: () => ({
				url: `/api/v1/hrms/formTag`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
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
		formClose: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/form/${id}/closed`,
				method: 'PUT'
			})
		}),
		formPublish: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/form/${id}/publish`,
				method: 'PUT'
			})
		}),
		formHeaderUpdate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/form/${id}/header`,
				method: 'PUT',
				body: body
			})
		}),
		formDetailUpdate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/form/${id}/detail`,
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
		formValidEntries: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/form/validEntries`,
				method: 'POST',
				body: body
			})
		}),
		formEntriesHeader: builder.query({
			query: (id) => ({
				url: `api/v1/hrms/form/${id}/entries/header`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		formEntriesData: builder.query({
			query: ({ id, filters }) => ({
				url: `api/v1/hrms/form/${id}/entries/data?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		formEntriesDataExport: builder.mutation({
			query: ({ id, filters }) => ({
				url: `api/v1/hrms/form/${id}/entries/data-export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
			keepUnusedDataFor: 0,
		}),
		entriesMarkAsValid: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/form/${id}/valid`,
				method: 'POST',
				body: body
			})
		}),
	})
})

export const {
	useLazyFormTagListQuery,
	useFormListQuery,
	useFormViewQuery,
	useFormDetailUpdateMutation,
	useFormHeaderUpdateMutation,
	useFormCreateMutation,
	useFormDeleteMutation,
	useFormPublishMutation,
	useFormCloseMutation,
	useFormEntriesHeaderQuery,
	useFormEntriesDataQuery,
	useFormValidEntriesMutation,
	useEntriesMarkAsValidMutation,
	useFormEntriesDataExportMutation,
} = formApi;