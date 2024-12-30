import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const benefitApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    benefitList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/benefit?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
  }),
})

export const {
  useLazyBenefitListQuery
} = benefitApi;