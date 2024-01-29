import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeChangeApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		employeeChangeList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeChange?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		employeeChangeExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeChange/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		employeeChangeExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeChange/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useEmployeeChangeListQuery,
	useEmployeeChangeExportCsvMutation,
	useEmployeeChangeExportExcelMutation,
} = employeeChangeApi;