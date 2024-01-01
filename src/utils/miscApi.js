import { apiSlice } from "./mainApiQuery";

export const miscApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    positionList: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/positions`,
      }),
      transformResponse: (response, meta, arg) => response.data,
    }),
  })
})

export const {
  usePositionListQuery
} = miscApi;