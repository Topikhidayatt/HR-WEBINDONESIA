import { serialize } from '../../../utils/Utils';
import { apiSlice, apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeContractApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		employeeContractList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeContract?${serialize(filters)}`,
			}),
			transformResponse: (response) => response.data,
		}),
		employeeContractExportCsv: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeContract/csv/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
		employeeContractExportExcel: builder.mutation({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeContract/excel/export?${serialize(filters)}`,
				responseHandler: (response) => response.blob()
			}),
		}),
	}),
})

export const {
	useEmployeeContractListQuery,
	useEmployeeContractExportCsvMutation,
	useEmployeeContractExportExcelMutation,
} = employeeContractApi;