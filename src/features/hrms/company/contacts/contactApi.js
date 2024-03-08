import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const contactApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        contactList: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/companyContact/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        contactCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyContact/${id}`,
                method: 'POST',
                body: body
            })
        }),
        contactUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/companyContact/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        contactDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/companyContact/${id}`,
                method: 'DELETE',
            })
        }),

    }),
})

export const {
    useContactListQuery,
    useContactCreateMutation,
    useContactDeleteMutation,
    useContactUpdateMutation,
} = contactApi;
