import { serialize } from '@utils/Utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const appraisalTemplateApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		surveyList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/survey?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		surveyDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/survey/${id}`,
				method: 'DELETE',
			})
		}),
		surveyCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/survey`,
				method: 'POST',
				body: body
			})
		}),
		surveyView: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/survey/${id}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		surveyQuestionReorder: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/survey/${id}/questionOrder`,
				method: 'PUT',
				body: body
			})
		}),
		surveyQuestionEdit: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/survey/${id}/question`,
				method: 'PUT',
				body: body
			})
		}),
		surveyQuestionCreate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/survey/${id}/question`,
				method: 'POST',
				body: body
			})
		}),
		surveyQuestionDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/survey/${id}/question`,
				method: 'DELETE',
			})
		}),
		surveyEmployeeList: builder.query({
			query: ({ id, filters }) => ({
				url: `/api/v1/hrms/survey/${id}/employee?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		surveyReceiverCreate: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/survey/${id}/receiver`,
				method: 'POST',
				body: body
			})
		}),
		surveyReceiverDeleteMultiple: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/survey/${id}/receivers`,
				method: 'DELETE',
				body: body
			})
		}),
		surveyReceiverDeleteSingle: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/survey/${id}/receiver`,
				method: 'DELETE',
			})
		}),
		surveyPublish: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/survey/${id}/publish`,
				method: 'PUT',
			})
		}),
		surveyApprove: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/survey/${id}/approve`,
				method: 'PUT',
			})
		}),
	}),
})

export const {
	useSurveyListQuery,
	useSurveyCreateMutation,
	useSurveyViewQuery,
	useSurveyDeleteMutation,
	useSurveyQuestionCreateMutation,
	useSurveyQuestionEditMutation,
	useSurveyQuestionDeleteMutation,
	useSurveyQuestionReorderMutation,
	useLazySurveyEmployeeListQuery,
	useSurveyReceiverCreateMutation,
	useSurveyReceiverDeleteSingleMutation,
	useSurveyReceiverDeleteMultipleMutation,
	useSurveyPublishMutation,
	useSurveyApproveMutation,
} = appraisalTemplateApi;