import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const ApplicantApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 20, // Seconds
		applicantList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/applicant?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		applicantExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/applicant/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		applicantExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/applicant/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useApplicantListQuery,
} = ApplicantApi;