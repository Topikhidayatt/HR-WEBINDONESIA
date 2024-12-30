import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const talentPoolApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		talentPoolList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/talentPool?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0, // Seconds
		}),
		talentPoolMoveToOnboarding: builder.mutation({
			query: (body) => ({
				url: `/api/v1/hrms/talentPool/moveToOnboarding`,
				method: 'POST',
				body: body,
			}),
		}),
		talentPoolCreate: builder.mutation({
			query: (body) => ({
				url: `/api/v1/hrms/talentPool`,
				method: 'POST',
				body: body,
			}),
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
	useTalentPoolListQuery,
	useTalentPoolCreateMutation,
	useTalentPoolMoveToOnboardingMutation
} = talentPoolApi;