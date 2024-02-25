import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const Pph21Api = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		pph21List: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/pph21?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		pph21Summary: builder.query({
			query: ({id, filters}) => ({
				url: `/api/v1/hrms/pph21/${id}?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),

	}),
})

export const {
	usePph21ListQuery,
	useLazyPph21ListQuery,
	usePph21SummaryQuery,
} = Pph21Api;