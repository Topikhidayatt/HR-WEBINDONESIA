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
		appraisalTemplateExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/appraisalTemplate/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		appraisalTemplateExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/appraisalTemplate/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useAppraisalTemplateListQuery,
	useAppraisalTemplateCreateMutation,
	useAppraisalTemplateExportCsvMutation,
	useAppraisalTemplateExportExcelMutation,
} = appraisalTemplateApi;