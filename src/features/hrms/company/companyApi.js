import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const companyApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        companyList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/company?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyTaxes: builder.query({
            query: (type) => ({
                url: `/api/v1/hrms/company/taxes/${type}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/company/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        companyCreate: builder.mutation({
            query: (body) => ({
                url: `api/v1/hrms/company`,
                method: 'POST',
                body: body
            })
        }),
        companyUpdate: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/company/${id}`,
                method: 'PUT',
                body: body
            })
        }),
        companyExportCsv: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/company/csv/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
        companyExportExcel: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/company/excel/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
        companyNonActive: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/company/${id}/nonactive`,
                method: 'PUT',
            })
        }),
    }),
})

export const {
    useCompanyListQuery,
    useCompanyViewQuery,
    useCompanyTaxesQuery,
    useCompanyCreateMutation,
    useCompanyUpdateMutation,
    useCompanyExportCsvMutation,
    useCompanyExportExcelMutation,
    useCompanyNonActiveMutation,
} = companyApi;
