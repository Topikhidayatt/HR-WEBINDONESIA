import { apiSliceHrms } from '@utils/mainApiQuery';
import { serialize } from '@utils/utils';

export const employeeChangeApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        employeeChangeList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/employeeChange?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        employeeChangeView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/employeeChange/${id}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        employeeChangePublish: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/employeeChange/${id}/publish`,
                method: 'PUT',
            })
        }),
        employeeChangeApprove: builder.mutation({
            query: (id) => ({
                url: `api/v1/hrms/employeeChange/${id}/approve`,
                method: 'PUT',
            })
        }),
    }),
});

export const {
    useEmployeeChangeListQuery,
    useEmployeeChangeViewQuery,
    useEmployeeChangePublishMutation,
    useEmployeeChangeApproveMutation,
} = employeeChangeApi;
