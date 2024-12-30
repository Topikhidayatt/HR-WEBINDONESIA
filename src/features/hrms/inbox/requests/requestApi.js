import { apiSliceHrms } from '@utils/mainApiQuery';
import { serialize } from '../../../../utils/utils';

export const requestApi = apiSliceHrms.injectEndpoints({
	endpoints: (builder) => ({
		requestList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/request?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		requestDetail: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/request/${id}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		requestProcess: builder.mutation({
			query: (id) => ({
				url: `/api/v1/hrms/request/${id}/request`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		requestCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/request`,
				method: 'POST',
				body: body
			})
		}),
		requestPublish: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/request/${id}/publish`,
				method: 'PUT',
			})
		}),
		requestApproved: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/request/${id}/approve`,
				method: 'PUT',
			})
		}),
		requestTemplate: builder.mutation({
			query: ({ type, company }) => ({
				url: `/api/v1/hrms/request/template/${type}/${company}`,
				responseHandler: (response) => response.blob()
			}),
		}),

	}),
});

export const {
	useRequestListQuery,
	useRequestTemplateMutation,
	useRequestDetailQuery,
	useRequestProcessMutation,
	useRequestCreateMutation,
	useLazyRequestDetailQuery,
	useRequestApprovedMutation,
	useRequestPublishMutation,
} = requestApi;
