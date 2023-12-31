import { serialize } from '../../../utils/Utils';
import { apiSlice } from '../../../utils/mainApiQuery';

export const leaveApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    leaveList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/leaveRequest?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
      keepUnusedDataFor: 0,
    }),
    leaveChecked: builder.mutation({
      query: ({ leaveId, note }) => {
        console.log('HERE', leaveId);
        return {
          url: `api/v1/regional/leaveRequest/${leaveId}/checked`,
          method: 'PATCH',
          body: {
            note
          }
        };
      }
    })
  }),
})

export const {
  useLeaveListQuery,
  useLeaveCheckedMutation
} = leaveApi;