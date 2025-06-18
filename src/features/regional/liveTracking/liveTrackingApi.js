import { apiSliceRegional } from '../../../utils/mainApiQuery';
import { serialize } from '../../../utils/utils';

export const liveTrackingApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    liveTrackingList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/liveTracking?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
      refetchOnMountOrArgChange: true,
    }),
    liveTrackingDetail: builder.query({
      query: ({ id, date }) => ({
        url: `/api/v1/regional/liveTracking/${id}/${date}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    liveTrackingExport: builder.mutation({
      query: (filters) => ({
        url: `/api/v1/regional/liveTracking/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  }),
})

export const {
  useLiveTrackingListQuery,
  useLazyLiveTrackingDetailQuery,
  useLiveTrackingExportMutation,
} = liveTrackingApi;