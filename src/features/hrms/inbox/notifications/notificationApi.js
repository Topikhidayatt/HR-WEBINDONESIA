import { apiSliceHrms } from '@utils/mainApiQuery';

const notificationApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        notificationList: builder.query({
            query: (type) => ({
                url: `/api/v1/hrms/notification/${type}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        notificationRead: builder.mutation({
            query: (id) => ({
                url: `/api/v1/hrms/notification/${id}`,
                method: 'PUT',
            }),
        }),
    }),
});

export const {
    useNotificationListQuery,
    useNotificationReadMutation,
} = notificationApi;
