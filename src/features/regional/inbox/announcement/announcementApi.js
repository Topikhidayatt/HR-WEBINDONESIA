import { apiSliceRegional } from '@utils/mainApiQuery';
import { serialize } from '../../../../utils/Utils';

const announcementApi = apiSliceRegional.injectEndpoints({
    endpoints: (builder) => ({
        announcementList: builder.query({
            query: (filters) => ({
                url: `/api/v1/regional/announce?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
    }),
});

export const {
    useAnnouncementListQuery
} = announcementApi;
