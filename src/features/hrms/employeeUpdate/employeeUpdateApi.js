import { serialize } from '../../../utils/utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeContractApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		employeeUpdateList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeUpdate?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		employeeUpdateExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeUpdate/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		employeeUpdateExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeUpdate/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useEmployeeUpdateListQuery,
	useEmployeeUpdateExportCsvMutation,
	useEmployeeUpdateExportExcelMutation,
} = employeeContractApi;