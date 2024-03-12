import { serialize } from '../../../utils/Utils';
import { apiSliceHrms } from '../../../utils/mainApiQuery';

export const employeeContractApi = apiSliceHrms.injectEndpoints({
	endpoints: builder => ({
		employeeContractList: builder.query({
			query: (filters) => ({
				url: `/api/v1/hrms/employeeContract?${serialize(filters)}`,
			}),
			keepUnusedDataFor: 0,
			transformResponse: (response) => response.data,
		}),
		employeeContractView: builder.query({
			query: (id) => ({
				url: `/api/v1/hrms/employeeContract/${id}`,
			}),
			keepUnusedDataFor: 0,
			transformResponse: (response) => response.data,
		}),
		employeeContractRenew: builder.mutation({
			query: ({ id, body }) => ({
				url: `api/v1/hrms/employeeContract/${id}/renewal`,
				method: 'PUT',
				body: body
			})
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
		employeeContractPublish: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/employeeContract/${id}/publish`,
				method: 'PUT',
			})
		}),
		employeeContractApproved: builder.mutation({
			query: (id) => ({
				url: `api/v1/hrms/employeeContract/${id}/approved`,
				method: 'PUT',
			})
		}),
	}),
})

export const {
	useEmployeeContractListQuery,
	useEmployeeContractViewQuery,
	useEmployeeContractRenewMutation,
	useEmployeeContractExportCsvMutation,
	useEmployeeContractExportExcelMutation,
	useEmployeeContractPublishMutation,
	useEmployeeContractApprovedMutation,
} = employeeContractApi;