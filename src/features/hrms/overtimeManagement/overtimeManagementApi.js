import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const overtimeManagementApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        overtimeManagementList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/overtimeManagement?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        overtimeManagementCreate: builder.mutation({
            query: (body) => ({
                url: `api/v1/hrms/overtimeManagement`,
                method: 'POST',
                body: body
            })
        }),
        overtimeManagementEdit: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/overtimeManagement/${id}`,
                method: 'PUT',
                body: body
            })
        }),
    })
})

export const {
    useOvertimeManagementListQuery,
    useOvertimeManagementCreateMutation,
    useOvertimeManagementEditMutation,
} = overtimeManagementApi;