import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const payslipApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    payslipList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/payslip?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
  overrideExisting: true,
})

export const {
  usePayslipListQuery,
} = payslipApi;