import { serialize } from '../../../../utils/utils';
import { apiSliceHrms } from '../../../../utils/mainApiQuery';

export const employeeNonactiveApi = apiSliceHrms.injectEndpoints({
    endpoints: builder => ({
        employeeNonactiveList: builder.query({
            query: (filters) => ({
                url: `/api/v1/hrms/employeeNonActive?${serialize(filters)}`,
            }),
            transformResponse: (response) => response.data,
            keepUnusedDataFor: 0, // Seconds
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
        employeeReactive: builder.mutation({
            query: ({ id, body }) => ({
                url: `api/v1/hrms/employeeNonActive/${id}/reactive`,
                method: 'PUT',
                body: body
            })
        }),
        employeeReactiveTemplate: builder.mutation({
            query: () => ({
                url: `/api/v1/hrms/employeeNonActive/templateReactivate`,
                responseHandler: (response) => response.blob()
            }),
        }),
    }),
})

export const {
    useEmployeeNonactiveListQuery,
    useEmployeeNonActiveViewQuery,
    useEmployeeReactiveMutation,
    useEmployeeReactiveTemplateMutation,
    useEmployeeNonactiveExportCsvMutation,
    useEmployeeNonactiveExportExcelMutation,
} = employeeNonactiveApi;