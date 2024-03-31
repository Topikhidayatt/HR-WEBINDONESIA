import { serialize } from '../../../utils/Utils';
import { apiSliceCompany } from '../../../utils/mainApiQuery';

export const appraisalTemplateApi = apiSliceCompany.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 20, // Seconds
		appraisalTemplateList: builder.query({
			query: (filters) => ({
				url: `/api/v1/company/appraisalTemplate?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		appraisalTemplateCreate: builder.mutation({
			query: (body) => ({
				url: `api/v1/company/appraisalTemplate`,
				method: 'POST',
				body: body
			})
		}),
	}),
})

export const {
	useAppraisalTemplateListQuery,
	useAppraisalTemplateCreateMutation,
	useAppraisalTemplateExportCsvMutation,
	useAppraisalTemplateExportExcelMutation,
} = appraisalTemplateApi;