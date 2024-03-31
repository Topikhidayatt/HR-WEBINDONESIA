import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const appraisalTemplateApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 20, // Seconds
		appraisalTemplateList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/appraisalTemplate?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		appraisalTemplateCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/hrms/appraisalTemplate`,
				method: 'POST',
				body: body
			})
		}),
	}),
})

export const {
	useAppraisalTemplateListQuery,
	useAppraisalTemplateCreateMutation,
} = appraisalTemplateApi;