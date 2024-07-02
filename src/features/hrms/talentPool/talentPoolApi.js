import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const TalentPoolApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        talentPoolList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/applicant?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 20, // Seconds
        }),
        talentPoolMoveFromApplicant: builder.mutation({
            query: ({ body }) => ({
                url: `/api/v1/hrms/talentPool/moveFromApplicant`,
                method: 'POST',
                body: body
            }),
        }),
    }),
})

export const {
    useTalentPoolListQuery,
    useTalentPoolMoveFromApplicantMutation,
} = TalentPoolApi;