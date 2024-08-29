import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const announceApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        announceList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/announce?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        announceView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/announce/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        announceCreate: builder.mutation({
            query: (body) => ({
                url: `api/v1/hrms/announce`,
                method: 'POST',
                body: body
            })
        }),
        announceEdit: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/announce/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    })
})

export const {
    useAnnounceListQuery,
    useAnnounceViewQuery,
    useAnnounceEditMutation,
    useAnnounceCreateMutation,
} = announceApi;