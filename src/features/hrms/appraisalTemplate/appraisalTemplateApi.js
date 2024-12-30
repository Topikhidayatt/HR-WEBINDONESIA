import { serialize } from '@utils/utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const appraisalTemplateApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		appraisalTemplateList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/appraisalTemplate?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		appraisalTemplateView: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/appraisalTemplate/${id}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		appraisalTemplateDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}`,
				method: 'DELETE',
			})
		}),
		appraisalTemplateCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/appraisalTemplate`,
				method: 'POST',
				body: body
			})
		}),
		appraisalTemplateCreateCriteria: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/criteria`,
				method: 'POST',
				body: body
			})
		}),
		appraisalTemplateEditTotal: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/total`,
				method: 'PUT',
				body: body
			})
		}),
		appraisalTemplateDeleteCriteria: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/criteria`,
				method: 'DELETE',
			})
		}),
		appraisalTemplateEditCriteria: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/criteria`,
				method: 'PUT',
				body: body
			})
		}),
		appraisalTemplateCreateAssessment: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/assessment`,
				method: 'POST',
				body: body
			})
		}),
		appraisalTemplateEditAssessment: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/assessment`,
				method: 'PUT',
				body: body
			})
		}),
		appraisalTemplateDeleteAssessment: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/appraisalTemplate/${id}/assessment`,
				method: 'DELETE',
			})
		}),
	}),
})

export const {
	useAppraisalTemplateListQuery,
	useLazyAppraisalTemplateListQuery,
	useAppraisalTemplateViewQuery,
	useAppraisalTemplateDeleteMutation,
	useAppraisalTemplateCreateMutation,
	useAppraisalTemplateEditTotalMutation,
	useAppraisalTemplateEditCriteriaMutation,
	useAppraisalTemplateCreateCriteriaMutation,
	useAppraisalTemplateDeleteCriteriaMutation,
	useAppraisalTemplateCreateAssessmentMutation,
	useAppraisalTemplateEditAssessmentMutation,
	useAppraisalTemplateDeleteAssessmentMutation,
} = appraisalTemplateApi;