import React, { useEffect, useState } from "react";

import _ from 'lodash';

import { Col, Modal, ModalBody, Row } from "reactstrap";

import { DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../components/Component";
import { useLazyCompanyAllowanceListQuery } from "../../company/payroll/allowance/companyAllowanceApi";
import { useLazyCompanyDeductionListQuery } from "../../company/payroll/deduction/deduction/companyDeductionApi";
import { useLazyCompanyInsuranceListQuery } from "../../company/payroll/insurance/default/companyInsuranceApi";

const VariableModal = ({ modal, closeModal, companyId }) => {
	const [allowance, setAllowance] = useState([]);
	const [deduction, setDeduction] = useState([]);
	const [insurance, setInsurance] = useState([]);


	const [companyAllowanceApi] = useLazyCompanyAllowanceListQuery();
	const [companyDeductionApi] = useLazyCompanyDeductionListQuery();
	const [companyInsuranceApi] = useLazyCompanyInsuranceListQuery();


	const getData = async () => {
		try {
			const { data: allowances } = await companyAllowanceApi({ id: companyId });
			const { data: insurances } = await companyInsuranceApi({ id: companyId });
			const { data: deduction } = await companyDeductionApi({ id: companyId });

			setAllowance(allowances);
			setDeduction(deduction);
			setInsurance(insurances);
		} catch (error) {
			console.log(error);
		}
	}

	useEffect(() => {
		if (modal) {
			getData();
		}
	}, [modal]);


	const [variables] = useState([
		{ label: "Document Number", value: "document_number" },
		{ label: "Employee Name", value: "employee_name" },
		{ label: "Employee NIP", value: "employee_nip" },
		{ label: "Position Name", value: "position_name" },
		{ label: "Company Name", value: "company_name" },
		{ label: "Group Name", value: "group_name" },
		{ label: "Branch Name", value: "branch_name" },
		{ label: "Subbranch Name", value: "subbranch_name" },
		{ label: "Employee Gender", value: "employee_gender" },
		{ label: "Birth Place", value: "employee_birth_place" },
		{ label: "Birth Date", value: "employee_birth_date" },
		{ label: "Employee KTP", value: "employee_ktp" },
		{ label: "Employee Address", value: "employee_address" },
		{ label: "Province Name", value: "province_name" },
		{ label: "City Name", value: "city_name" },
		{ label: "Join Date", value: "employee_join" },
		{ label: "Start Date", value: "employee_start_date" },
		{ label: "End Contract", value: "employee_end_contract" },
		{ label: "Work Location", value: "work_location" },
		{ label: "Basic Salary", value: "basic_salary" },
		{ label: "Wage", value: "wage" }
	]);

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="xl">
			<ModalBody>
				<a
					href="#cancel"
					onClick={(ev) => {
						ev.preventDefault();
						closeModal();
					}}
					className="close"
				>
					<Icon name="cross-sm"></Icon>
				</a>
				<div className="p-2">
					<h5 className="subject">Document Variable</h5>
					<div className="mt-4">
						<Row>
							<Col size="6">
								<DataTable className="">
									<DataTableBody compact>
										<DataTableHead className="nk-tb-item nk-tb-head">
											<DataTableRow>
												<span className="sub-text">Allowance Name</span>
											</DataTableRow>
											<DataTableRow size="md">
												<span className="sub-text ">Shortcode</span>
											</DataTableRow>
										</DataTableHead>
										{variables.map((item) => (
											<DataTableItem key={item.value}>
												<DataTableRow>
													<span className='tb-lead'>{item.label}</span>
												</DataTableRow>
												<DataTableRow>
													<span className='tb-lead'>{'[' + item.value + ']'}</span>
												</DataTableRow>
											</DataTableItem>
										))}
									</DataTableBody>
								</DataTable>
							</Col>
							<Col size="6">
								<DataTable className="">
									<DataTableBody compact>
										<DataTableHead className="nk-tb-item nk-tb-head">
											<DataTableRow>
												<span className="sub-text">Variable Name</span>
											</DataTableRow>
											<DataTableRow size="md">
												<span className="sub-text ">Shortcode</span>
											</DataTableRow>
										</DataTableHead>
										{allowance.map((item) => (
											<DataTableItem key={item.allowance_id} >
												<DataTableRow>
													<span className='tb-lead'>{item.allowance_name}</span>
												</DataTableRow>
												<DataTableRow>
													<span className='tb-lead'>{`[allowance_${item.allowance_id}]`}</span>
												</DataTableRow>
											</DataTableItem>
										))}
										{insurance.map((item) => (
											<DataTableItem key={item.insurance_id} >
												<DataTableRow>
													<span className='tb-lead'>{item.insurance_name}</span>
												</DataTableRow>
												<DataTableRow>
													<span className='tb-lead'>{`[insurance_${item.insurance_id}]`}</span>
												</DataTableRow>
											</DataTableItem>
										))}
										{deduction.map((item) => (
											<DataTableItem key={item.deduction_id} >
												<DataTableRow>
													<span className='tb-lead'>{item.deduction_name}</span>
												</DataTableRow>
												<DataTableRow>
													<span className='tb-lead'>{`[deduction_${item.deduction_id}]`}</span>
												</DataTableRow>
											</DataTableItem>
										))}
									</DataTableBody>
								</DataTable>
							</Col>
						</Row>
					</div>
				</div>
			</ModalBody>
		</Modal >
	);
};
export default VariableModal;
