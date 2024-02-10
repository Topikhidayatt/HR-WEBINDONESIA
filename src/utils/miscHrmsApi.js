import { apiSliceHrms } from "./mainApiQuery";

export const miscHrmsApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    // HRMS
    companyPositionMiscList: builder.query({
      query: () => ({
        url: `/api/v1/hrms/misc/positions`,
      }),
      keepUnusedDataFor: 3600,
      transformResponse: (response) => response.data,
    }),
    companyMiscList: builder.query({
      query: () => ({
        url: `/api/v1/hrms/misc/companies`,
      }),
      keepUnusedDataFor: 3600,
      transformResponse: (response) => response.data,
    }),
  })
})

export const {
  useCompanyPositionMiscListQuery,
  useLazyCompanyMiscListQuery,
  useCompanyMiscListQuery,
} = miscHrmsApi;