import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const onboardingApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		keepUnusedDataFor: 0, // Seconds
		onboardingList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/onboarding?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		onboardingView: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/onboarding/${id}`,
			}),
			transformResponse: (response) => response.data,
		}),
		talentExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/talentPool/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		talentExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/talentPool/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useOnboardingListQuery,
	useOnboardingViewQuery,
} = onboardingApi;