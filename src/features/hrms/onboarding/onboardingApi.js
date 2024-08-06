import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const onboardingApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		onboardingList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/onboarding?${serialize(filters)}`,
			}),
			keepUnusedDataFor: 0, // Seconds
			transformResponse: (response) => response.data,
		}),
		onboardingView: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/onboarding/${id}`,
			}),
			keepUnusedDataFor: 0, // Seconds
			transformResponse: (response) => response.data,
		}),
		onboardingCreateDocument: builder.mutation({
			query: ({ id, body }) => ({
				url: `/api/v1/hrms/onboarding/${id}/document`,
				method: 'POST',
				body: body,
			}),
		}),
		onboardingEdit: builder.mutation({
			query: ({ id, body }) => ({
				url: `/api/v1/hrms/onboarding/${id}`,
				method: 'PUT',
				body: body,
			}),
		}),
		onboardingDeleteDocument: builder.mutation({
			query: (id) => ({
				url: `/api/v1/hrms/onboarding/${id}/document`,
				method: 'DELETE',
			}),
		}),
		onboardingCreateJob: builder.mutation({
			query: ({ id, body }) => ({
				url: `/api/v1/hrms/onboarding/${id}/job`,
				method: 'POST',
				body: body,
			}),
		}),
		onboardingEditJob: builder.mutation({
			query: ({ id, body }) => ({
				url: `/api/v1/hrms/onboarding/${id}/job`,
				method: 'PUT',
				body: body,
			}),
		}),
		onboardingDeleteJob: builder.mutation({
			query: (id) => ({
				url: `/api/v1/hrms/onboarding/${id}/job`,
				method: 'DELETE',
			}),
		}),
		onboardingApproval: builder.mutation({
			query: ({ id, type }) => ({
				url: `api/v1/hrms/onboarding/${id}/${type}`,
				method: 'PUT',
			})
		}),
		onboardingMoveToEmployee: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/onboarding/${id}/moveToEmployee`,
				method: 'POST',
				body,
			}),
			transformResponse: (response) => response.data,
		}),
	}),
})

export const {
	useOnboardingListQuery,
	useOnboardingViewQuery,
	useOnboardingEditMutation,

	useOnboardingEditJobMutation,
	useOnboardingCreateJobMutation,
	useOnboardingDeleteJobMutation,

	useOnboardingCreateDocumentMutation,
	useOnboardingDeleteDocumentMutation,

	useOnboardingApprovalMutation,
	useOnboardingMoveToEmployeeMutation,
} = onboardingApi;