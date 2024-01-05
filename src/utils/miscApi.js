import { apiSlice } from "./mainApiQuery";

export const miscApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    positionList: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/positions`,
      }),
      transformResponse: (response, meta, arg) => response.data,
    }),
    employeeMiscList: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/employees`,
      }),
      keepUnusedDataFor: 0,
      transformResponse: (response, meta, arg) => response.data,
    }),
  })
})

export const {
  usePositionListQuery,
  useEmployeeMiscListQuery,
  useLazyEmployeeMiscListQuery
} = miscApi;