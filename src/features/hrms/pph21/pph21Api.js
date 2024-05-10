import { serialize } from '@utils/Utils';
import { apiSliceHrms } from '@utils/mainApiQuery';

export const Pph21Api = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		pph21List: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/pph21?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		pph21DetailHeader: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/pph21/${id}/headers`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		pph21DetailData: builder.query({
			query: ({ id, filters }) => ({
				url: `/api/v1/hrms/pph21/${id}/data?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
			keepUnusedDataFor: 0,
		}),
		pph21Import: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/pph21/${id}/import`,
				method: 'PUT',
				body: body
			})
		}),
		pph21Template: builder.mutation({
			query: (id) => ({
				url: `/api/v1/hrms/pph21/${id}/template`,
				responseHandler: (response) => response.blob(),
			}),
		}),
		pph21ExportExcel: builder.mutation({
			query: ({ id, filters }) => ({
				url: `api/v1/hrms/pph21/excel/export/${id}?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		pph21ExportCsv: builder.mutation({
			query: ({ id, filters }) => ({
				url: `api/v1/hrms/pph21/csv/export/${id}?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
});

export const {
	usePph21ListQuery,
	usePph21DetailHeaderQuery,
	usePph21DetailDataQuery,
	usePph21ImportMutation,
	usePph21TemplateMutation,
	usePph21ExportCsvMutation,
	usePph21ExportExcelMutation,
} = Pph21Api;