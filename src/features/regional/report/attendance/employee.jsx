import { serialize } from '../../../../utils/Utils';
import { apiSlice, apiSliceRegional } from '../../../../utils/mainApiQuery';

export const employee = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    keepUnusedDataFor: 10, // Seconds
    employeeList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/employee?${serialize(filters)}`,
      }),
      transformResponse: (response, meta, arg) => response.data,
    }),
  })
})

export const {
  useEmployeeListQuery
} = employee;