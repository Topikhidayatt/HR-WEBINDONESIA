import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const taxPieceApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    taxPieceList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/taxPiece?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    taxPieceView1721: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/taxPiece/${id}/view`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    taxPieceCreate: builder.mutation({
      query: (body) => ({
        url: `api/v1/hrms/taxPiece`,
        method: 'POST',
        body
      }),
      transformResponse: (response) => response.data,
    }),
    taxPieceViewHeader: builder.query({
      query: (id) => ({
        url: `/api/v1/hrms/taxPiece/${id}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    taxPieceViewData: builder.query({
      query: ({ id, filters }) => ({
        url: `/api/v1/hrms/taxPiece/${id}/data?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    taxPieceGenerate: builder.mutation({
      query: (id) => ({
        url: `api/v1/hrms/taxPiece/${id}/generate`,
        method: 'PUT',
      })
    }),
    taxPieceApproval: builder.mutation({
      query: ({ id, type }) => ({
        url: `api/v1/hrms/taxPiece/${id}/${type}`,
        method: 'PUT',
      })
    }),
    taxPieceExport: builder.mutation({
      query: ({ filters, id, type }) => ({
        url: `/api/v1/hrms/taxPiece/${id}/${type}/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob(),
      }),
      keepUnusedDataFor: 0,
    }),
  }),

})

export const {
  useTaxPieceListQuery,
  useTaxPieceView1721Query,
  useTaxPieceCreateMutation,
  useTaxPieceViewHeaderQuery,
  useTaxPieceViewDataQuery,
  useTaxPieceGenerateMutation,
  useTaxPieceExportMutation,
  useTaxPieceApprovalMutation,
} = taxPieceApi;