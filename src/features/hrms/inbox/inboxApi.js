import { apiSliceHrms } from '@utils/mainApiQuery';

export const inboxApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        inboxCounts: builder.query({
            query: () => ({
                url: `/api/v1/hrms/inbox/counts`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
    }),
});

export const {
    useInboxCountsQuery,
} = inboxApi;
