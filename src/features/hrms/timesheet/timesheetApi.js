import { serialize } from "../../../utils/utils";
import { apiSliceHrms } from "../../../utils/mainApiQuery";


export const timesheetApi = apiSliceHrms.injectEndpoints({
    endpoints: (builder) => ({
        getTimesheet: builder.query({
            query: (params) => ({ url: `/api/v1/hrms/timesheet?${serialize(params)}` }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0,
        }),
        timesheetExport: builder.mutation({
            query: ({ filters, format }) => ({
                url: `/api/v1/hrms/timesheet/${format}/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
    }),

});

export const { useGetTimesheetQuery, useTimesheetExportMutation } = timesheetApi;