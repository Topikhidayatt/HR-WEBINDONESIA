import { apiSliceRegional } from '@utils/mainApiQuery';

export const inboxApi = apiSliceRegional.injectEndpoints({
    endpoints: (builder) => ({
        inboxCounts: builder.query({
            query: () => ({
                url: `/api/v1/regional/inbox/counts?`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
    }),
});

export const {
    useInboxCountsQuery,
} = inboxApi;
