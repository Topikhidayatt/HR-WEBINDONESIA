
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const talentRoleApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        talentRoleList: builder.query({
            query: () => ({
                url: `/api/v1/hrms/talentRole`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0, // Seconds
        }),
    }),
})

export const {
    useTalentRoleListQuery,
    useLazyTalentRoleListQuery,
} = talentRoleApi;