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
    })
})

export const {
    useOvertimeManagementListQuery,
} = overtimeManagementApi;