import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const positionApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        positionList: builder.query({
            query: ({ id, filters }) => ({
                url: `/api/v1/hrms/position/${id}?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        positionCreate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/position/${id}`,
                method: 'POST',
                body: body
            })
        }),
        positionUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/position/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        positionDelete: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/position/${id}`,
                method: 'DELETE',
            })
        }),
    }),
})

export const {
    usePositionListQuery,
    usePositionCreateMutation,
    usePositionUpdateMutation,
    usePositionDeleteMutation
} = positionApi;
