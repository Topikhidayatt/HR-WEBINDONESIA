import { apiSliceCompany } from "./mainApiQuery";

export const miscCompanyApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        positionList: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/positions`,
            }),
            transformResponse: (response) => response.data,
        }),
        employeeMiscList: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/employee`,
            }),
            keepUnusedDataFor: 0,
            transformResponse: (response) => response.data,
        }),
        companyMiscStackedData: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/stackedCompanyData`,
            }),
            keepUnusedDataFor: 3600,
            transformResponse: (response) => response.data,
        }),
        EmployeeMiscView: builder.mutation({
            query: (id) => ({
                url: `/api/v1/company/misc/employee/${id}`,
            }),
            transformResponse: (response) => response.data,
        }),
        groupList: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/groups`,
            }),
            transformResponse: (response) => response.data,
        }),
        companySettings: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/companySetting`,
            }),
            transformResponse: (response) => response.data,
        }),
    })
})

export const {
    usePositionListQuery,
    useLazyPositionListQuery,
    useEmployeeMiscViewMutation,
    useLazyEmployeeMiscListQuery,
    useLazyCompanyMiscStackedDataQuery,
    useLazyCompanySettingsQuery,
    useGroupListQuery,
    useLazyGroupListQuery,
} = miscCompanyApi;
