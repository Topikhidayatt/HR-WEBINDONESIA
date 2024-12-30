import { serialize } from '../../../../utils/utils';
import { apiSliceRegional } from '../../../../utils/mainApiQuery';

export const shiftApi = apiSliceRegional.injectEndpoints({
    endpoints: builder => ({
        shiftList: builder.query({
            query: (filters) => ({
                url: `/api/v1/regional/shift?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 60, // Seconds
        }),
        shiftCreate: builder.mutation({
            query: (body) => ({
                url: `/api/v1/regional/shift`,
                method: 'POST',
                body: body
            }),
            transformResponse: (response) => response.data,
        }),
        shiftUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `/api/v1/regional/shift/${id}`,
                method: 'PUT',
                body: body
            }),
            transformResponse: (response) => response.data,
        }),
    }),
})

export const {
    useShiftListQuery,
    useLazyShiftListQuery,
    useShiftCreateMutation,
    useShiftUpdateMutation,
} = shiftApi;