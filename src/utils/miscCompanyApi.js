import { apiSliceCompany } from "./mainApiQuery";

export const miscCompanyApi = apiSliceCompany.injectEndpoints({
    endpoints: builder => ({
        // Regional
        positionList: builder.query({
            query: () => ({
                url: `/api/v1/company/misc/positions`,
            }),
            transformResponse: (response) => response.data,
        }),
    })
})

export const {
    usePositionListQuery,
    useLazyPositionListQuery,
} = miscCompanyApi;