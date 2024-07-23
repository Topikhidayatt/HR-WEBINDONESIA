import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const ApplicantApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		applicantList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/applicant?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		applicantMoveToTalentPool: builder.mutation({
            query: ({ body }) => ({
                url: `/api/v1/hrms/applicant/moveToTalentPool`,
                method: 'POST',
                body: body
            }),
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
	useApplicantMoveToTalentPoolMutation
} = ApplicantApi;