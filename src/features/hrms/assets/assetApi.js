import { serialize } from '../../../utils/utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const assetApi = apiSliceHrms.injectEndpoints({
  endpoints: builder => ({
    assetList: builder.query({
      query: (filters) => ({
        url: `/api/v1/hrms/asset?${serialize(filters)}`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    assetCategoryList: builder.query({
      query: () => ({
        url: `/api/v1/hrms/asset/category`,
      }),
      transformResponse: (response) => response.data,
      keepUnusedDataFor: 0,
    }),
    assetExportExcel: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/asset/excel/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
    assetExportCsv: builder.mutation({
      query: (filters) => ({
        url: `api/v1/hrms/asset/csv/export?${serialize(filters)}`,
        responseHandler: (response) => response.blob()
      }),
    }),
  })
})

export const {
  useAssetListQuery,
  useAssetCategoryListQuery,
  useLazyAssetCategoryListQuery,
  useAssetExportExcelMutation,
  useAssetExportCsvMutation
} = assetApi;