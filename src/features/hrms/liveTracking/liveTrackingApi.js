import { apiSliceHrms } from '../../../utils/mainApiQuery';
import { serialize } from '../../../utils/utils';

export const liveTrackingApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    liveTrackingList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/liveTracking?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
      refetchOnMountOrArgChange: true,
    }),
    liveTrackingDetail: builder.query({
      query: ({ id, date }) => ({
        url: `/api/v1/hrms/liveTracking/${id}/${date}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
})

export const {
  useLiveTrackingListQuery,
  useLazyLiveTrackingDetailQuery,
} = liveTrackingApi;