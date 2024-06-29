import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const formApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        entriesMarkAsValid: builder.mutation({
            query: (body) => ({
                url: `api/v1/hrms/entries/validEntries`,
                method: 'POST',
                body: body
            })
        }),
    })
})

export const {
    useEntriesMarkAsValidMutation,
} = formApi;