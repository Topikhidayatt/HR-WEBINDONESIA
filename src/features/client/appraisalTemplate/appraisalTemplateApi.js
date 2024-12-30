import { serialize } from '../../../utils/utils';
import { apiSliceCompany } from '../../../utils/mainApiQuery';

export const appraisalTemplateApi = apiSliceCompany.injectEndpoints({
	endpoints: builder => ({
		appraisalTemplateList: builder.query({
			query: (filters) => ({
				url: `/api/v1/company/appraisalTemplate?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		appraisalTemplateCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/company/appraisalTemplate`,
				method: 'POST',
				body: body
			})
		}),
		appraisalTemplateView: builder.query({
			query: (id) => ({
				url: `/api/v1/company/appraisalTemplate/${id}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		appraisalTemplateDelete: builder.mutation({
			query: (id) => ({
				url: `api/v1/company/appraisalTemplate/${id}`,
				method: 'DELETE',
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