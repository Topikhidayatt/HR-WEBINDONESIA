import { serialize } from '../../../utils/utils';
import { apiSliceRegional } from '../../../utils/mainApiQuery';

export const assetApi = apiSliceRegional.injectEndpoints({
  endpoints: builder => ({
    assetList: builder.query({
      query: (filters) => ({
        url: `/api/v1/regional/asset?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    assetCategoryList: builder.query({
      query: () => ({
        url: `/api/v1/regional/asset/category`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    assetLocationList: builder.query({
      query: () => ({
        url: `/api/v1/regional/asset/location`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    assetCreate: builder.mutation({
      query: (body) => {
        return {
          url: `api/v1/regional/asset`,
          method: 'POST',
          body: body
        };
      }
    }),
    assetUpdate: builder.mutation({
      query: ({ assetId, body }) => {
        return {
          url: `api/v1/regional/asset/${assetId}`,
          method: 'PUT',
          body: body
        };
      }
    }),
    assetExportExcel: builder.mutation({
      query: (filters) => ({
        url: `api/v1/regional/asset/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    assetExportCsv: builder.mutation({
      query: (filters) => ({
        url: `api/v1/regional/asset/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useAssetListQuery,
  useAssetCategoryListQuery,
  useLazyAssetCategoryListQuery,
  useLazyAssetLocationListQuery,
  useAssetExportExcelMutation,
  useAssetExportCsvMutation,
  useAssetCreateMutation,
  useAssetUpdateMutation
} = assetApi;