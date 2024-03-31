import { apiSliceCompany } from "./mainApiQuery";

export const miscCompanyApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        positionList: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/positions`,
            }),
            transformResponse: (response) => response.data,
        }),
        groupList: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/groups`,
            }),
            transformResponse: (response) => response.data,
        }),
    })
})

export const {
    usePositionListQuery,
    useLazyPositionListQuery,
    useGroupListQuery,
    useLazyGroupListQuery,
} = miscCompanyApi;
