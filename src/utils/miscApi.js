import { apiSlice } from "./mainApiQuery";

export const miscApi = apiSlice.injectEndpoints({
  endpoints: builder => ({
    // Regional
    positionList: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/positions`,
      }),
      transformResponse: (response) => response.data,
    }),
    positionMiscList: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/positions`,
      }),
      transformResponse: (response) => response.data,
    }),
    employeeMiscList: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/employee`,
      }),
      keepUnusedDataFor: 0,
      transformResponse: (response) => response.data,
    }),
    companyMiscStackedData: builder.query({
      query: () => ({
        url: `/api/v1/regional/misc/stackedCompanyData`,
      }),
      keepUnusedDataFor: 3600,
      transformResponse: (response) => response.data,
    }),
    EmployeeMiscView: builder.mutation({
      query: (id) => ({
        url: `/api/v1/regional/misc/employee/${id}`,
      }),
      transformResponse: (response) => response.data,
    }),
    attendanceCheck: builder.mutation({
      query: ({ id, date }) => {
        console.log(id, date);
        return ({
          url: `/api/v1/regional/misc/attendance/${id}/${date}`,
        });
      },
      transformResponse: (response) => response.data,
    }),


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
  usePositionListQuery,
  useEmployeeMiscListQuery,
  useLazyPositionMiscListQuery,
  useLazyEmployeeMiscListQuery,
  useLazyCompanyMiscStackedDataQuery,
  useEmployeeMiscViewMutation,
  useAttendanceCheckMutation,
  useCompanyPositionMiscListQuery,
  useCompanyMiscListQuery,
} = miscApi;