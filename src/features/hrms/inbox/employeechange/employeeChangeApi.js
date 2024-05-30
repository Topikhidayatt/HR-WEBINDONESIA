import { apiSliceHrms } from '@utils/mainApiQuery';
import { serialize } from '@utils/Utils';

export const employeeChangeApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        employeeChangeList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/employeeChange?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        requestDetail: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/request/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        requestPublish: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/request/${id}/publish`,
                method: 'PUT',
            })
        }),
        requestApproved: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/request/${id}/approve`,
                method: 'PUT',
            })
        }),
    }),
});

export const {
    useEmployeeChangeListQuery
} = employeeChangeApi;
