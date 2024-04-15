import { serialize } from '../../../../utils/Utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const employeeNonactiveApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        keepUnusedDataFor: 20, // Seconds
        employeeNonactiveList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/employeeNonActive?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
        }),
        employeeNonActiveView: builder.query({
            query: (id) => ({
                url: `/api/v1/hrms/employeeNonActive/${id}`,
            }),
            transformResponse: (response) => response.data,
        }),
        employeeNonactiveExportCsv: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/employeeNonActive/csv/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
        employeeNonactiveExportExcel: builder.mutation({
            query: (filters) => ({
                url: `/api/v1/hrms/employeeNonActive/excel/export?${serialize(filters)}`,
                responseHandler: (response) => response.blob()
            }),
        }),
    }),
})

export const {
    useEmployeeNonactiveListQuery,
    useEmployeeNonActiveViewQuery,
    useEmployeeNonactiveExportCsvMutation,
    useEmployeeNonactiveExportExcelMutation,
} = employeeNonactiveApi;