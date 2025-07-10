import React, { useEffect, useState } from "react";

import { Modal, ModalBody } from "reactstrap";

import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";
import { Button, Col, Row, Icon, RSelect } from "../../../components/Component";

const FilterModal = ({ modal, closeModal, filters, setFilters }) => {
	const [companiesTemp, setCompaniesTemp] = useState([]);
	const [groupsTemp, setGroupsTemp] = useState([]);
	const [branchesTemp, setBranchesTemp] = useState([]);
	const [positionsTemp, setPositionsTemp] = useState([]);
	const [formData, setFormData] = useState({
		company: filters?.company || null,
		group: filters?.group || null,
		branch: filters?.branch || [],
		positions: filters?.positions || [],
		employee: filters?.employee || [],
		employeeCase: filters.employeeCase || [],
		status: filters?.status || { label: 'All', value: 'All' },
	});

	const [getDataCompanyApi] = useLazyCompanyMiscAdminQuery();

	const getData = async () => {
		const { data: companies } = await getDataCompanyApi();
		setCompaniesTemp(companies);
	}

	useEffect(() => {
		getData();

		if (filters?.company) {
			handleCompanyChange(filters?.company);
		}

		if (filters?.group) {
			handleGroupChange(filters?.group);
		}

		if (filters?.branch) {
			setFormData({ ...formData, branch: filters?.branch });
		}

		if (filters?.positions) {
			setFormData({ ...formData, positions: filters?.positions });
		}
	}, [filters]);

	const handleCompanyChange = async (val) => {
		setFormData({ ...formData, branch: [], group: null, positions: [], employee: [], company: val });
		setGroupsTemp(val.groups);
		setPositionsTemp(val.positions);
		setBranchesTemp([]);
	}

	const handleGroupChange = (val) => {
		setFormData({ ...formData, branch: [], group: val });
		setBranchesTemp(val.branches);
	}

	const resetFilter = () => {
		setFormData({ ...formData, branch: [], group: null, positions: [], employee: [], company: null, employeeCase: [] });
		setFilters({ ...filters, company: null, group: null, branch: [], positions: [], employee: [], employeeCase: [] });
		closeModal();
	}

	const applyFilter = () => {
		setFilters({ ...filters, company: formData.company, group: formData.group, branch: formData.branch, positions: formData.positions, employee: formData.employee, status: formData.status, employeeCase: formData.employeeCase });

		// close dropdown
		closeModal();
	}

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="lg" container=".nk-chat">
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
					<h5 className="title">Filter Live Tracking</h5>
					<Row className="mt-4">
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Company <sup className="text-danger">*</sup></label>
								<div className="form-wrap">
									<RSelect
										options={companiesTemp?.map((item) => ({
											label: item.company_name,
											value: item.company_id,
											groups: item.groups,
											positions: item.positions,
										}))}
										value={formData.company}
										className="w-full"
										placeholder="Select Company"
										onChange={(val) => handleCompanyChange(val)}
									/>
								</div>
							</div>
						</Col>
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Group</label>
								<div className="form-wrap">
									<RSelect
										isDisabled={groupsTemp.length == 0}
										options={groupsTemp?.map((item) => ({
											label: item.company_group_name,
											value: item.company_group_id,
											branches: item.branches,
										}))}
										className="w-full"
										placeholder="Select Group"
										value={formData.group}
										onChange={(val) => handleGroupChange(val)}
									/>
								</div>
							</div>
						</Col>
					</Row>
					<Row className="mt-3">
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Branch</label>
								<div className="form-wrap">
									<RSelect
										isMulti
										isDisabled={branchesTemp.length == 0}
										options={branchesTemp?.map((item) => ({
											label: item.branch_name,
											value: item.branch_id,
										}))}
										className="w-full"
										placeholder="Select Branch"
										value={formData.branch}
										onChange={(val) => setFormData({ ...formData, branch: val })}
									/>
								</div>
							</div>
						</Col>
						<Col size="6">
							<div className="form-group">
								<label className="form-label">Position</label>
								<div className="form-wrap">
									<RSelect
										isMulti
										isDisabled={positionsTemp.length == 0}
										options={positionsTemp?.map((position) => ({ label: position.position_name, value: position.position_id }))}
										className="w-full"
										placeholder="Select Position"
										value={formData.positions}
										onChange={(val) => setFormData({ ...formData, positions: val })}
									/>
								</div>
							</div>
						</Col>
					</Row>
					<Row className="mt-3">
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Status</label>
								<div className="form-wrap">
									<RSelect
										options={[
											{ label: 'All', value: 'All' },
											{ label: 'Disable', value: 'Disable' },
											{ label: 'Active', value: 'Active' }
										]}
										className="w-full"
										placeholder="Select Status"
										value={formData.status}
										onChange={(val) => setFormData({ ...formData, status: val })}
									/>
								</div>
							</div>
						</Col>
						<Col md="6">
							<div className="form-group">
								<label className="form-label">Case</label>
								<div className="form-wrap">
									<RSelect
										isMulti
										options={[
											{ label: 'Fraud', value: 'Fraud' },
											{ label: 'Claim', value: 'Claim' },
											{ label: 'COD', value: 'COD' }
										]}
										className="w-full"
										placeholder="Select Case"
										value={formData.employeeCase}
										onChange={(val) => setFormData({ ...formData, employeeCase: val })}
									/>
								</div>
							</div>
						</Col>
					</Row>

					<Row className="mt-4">
						<Col size="12">
							<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
								<li>
									<Button color="primary" size="md" onClick={applyFilter}>
										Submit
									</Button>
								</li>
								<li>
									<Button color="danger" size="md" onClick={resetFilter}>
										Reset
									</Button>
								</li>
							</ul>
						</Col>
					</Row>
				</div>
			</ModalBody>
		</Modal>
	);
};
export default FilterModal;
