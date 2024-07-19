import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const TalentApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		talentList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/talentPool?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 20, // Seconds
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
	useTalentListQuery,
} = TalentApi;