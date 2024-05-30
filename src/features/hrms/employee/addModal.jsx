import React, { useEffect, useState } from "react";

import moment from "moment";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";

import { useLazyCompanyMiscAdminQuery, useLazyStatusPTKPQuery } from "../../../utils/miscHrmsApi";

const CreateModal = ({ modal, closeModal, formData, setFormData, isLoading, onSubmit }) => {
	const [statuses, setStatuses] = useState([]);
	const [companies, setCompanies] = useState([]);
	const [groups, setGroups] = useState([]);
	const [branches, setBranches] = useState([]);
	const [subBranches, setSubBranches] = useState([]);
	const [positions, setPositions] = useState([]);

	const [isLoadingData, setIsLoadingData] = useState(false);

	const [getStatusPTKPApi] = useLazyStatusPTKPQuery();
	const [getCompanyApi] = useLazyCompanyMiscAdminQuery();

	const handleCompanyChange = (val) => {
		setGroups(val.groups);
		setPositions(val.positions);
		setFormData({ ...formData, company: val, group: '', branch: '', subbranch: '', position: '' });
		setBranches([]);
		setSubBranches([]);
	}

	const handleGroupChange = (val) => {
		setBranches(val.extras);
		setFormData({ ...formData, group: val, branch: '', subbranch: '' });
		setSubBranches([]);
	}

	const handleBranchChange = (val) => {
		setSubBranches(val.extras)
		setFormData({ ...formData, branch: val, subBranch: '' });
	}

	const getData = async () => {
		try {
			const { data: companies } = await getCompanyApi();
			const { data } = await getStatusPTKPApi();
			setStatuses(data);
			setCompanies(companies);
		} catch (error) {
			console.log(error);
		}
	}

	useEffect(() => {
		if (modal) {
			setIsLoadingData(true);
			getData();
			setIsLoadingData(false);
		} else {
			setCompanies([]);
			setGroups([]);
			setBranches([]);
			setPositions([]);
		}
	}, [modal]);

	useEffect(() => {
		reset(formData);
	}, [formData]);

	const { reset, register, handleSubmit, formState: { errors } } = useForm();

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="xl">
			<ModalBody>
				<a
					href="#cancel"
					onClick={(ev) => {
						ev.preventDefault();
						closeModal()
					}}
					className="close"
				>
					<Icon name="cross-sm"></Icon>
				</a>
				<div className="p-2">
					<h5 className="title">Add New Employee</h5>
					{isLoadingData ? (
						<div className="text-center py-5"><Spinner color="dark" /></div>
					) : (
						<div className="mt-4">
							<Form className="row gy-2" noValidate onSubmit={handleSubmit(onSubmit)}>
								<Col md="12">
									<div className=" mb-0  pt-2 mt-2 text-center mb-4">
										<h5>Personal Information</h5>
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Full Name <sup className="text-danger fw-italic">*</sup></label>
										<div className="form-control-wrap">
											<input
												type="text"
												{...register('name', { required: "Full Name field is required" })}
												value={formData.name}
												placeholder="Enter Full Name"
												onChange={(e) => setFormData({ ...formData, name: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">NIP <sup className="text-danger">Leave blank for auto generate</sup></label>
										<div className="form-control-wrap">
											<input
												type="text"
												value={formData.nip}
												placeholder="Enter NIP (Optional)"
												onChange={(e) => setFormData({ ...formData, nip: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.nip && <span className="text-danger fs-11px fw-italic">{errors.nip.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Gender <sup className="text-danger">*</sup></label>
										<RSelect
											options={[
												{ value: 'Laki-laki', label: 'Laki-laki' },
												{ value: 'Perempuan', label: 'Perempuan' },
											]}
											value={formData.gender}
											placeholder="Select Gender"
											{...register('gender', { required: "Gender field is required" })}
											onChange={(val) => setFormData({ ...formData, gender: val })}
										/>
										{errors.gender && <span className="text-danger fs-11px fw-italic">{errors.gender.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Religion <sup className="text-danger">*</sup></label>
										<RSelect
											options={[
												{ value: 'Islam', label: 'Islam' },
												{ value: 'Kristen', label: 'Kristen' },
												{ value: 'Khatolik', label: 'Khatolik' },
												{ value: 'Hindu', label: 'Hindu' },
												{ value: 'Budha', label: 'Budha' },
												{ label: 'Khonghucu', value: 'khonghucu' },
											]}
											value={formData.religion}
											placeholder="Select Religion"
											{...register('religion', { required: "Religion field is required" })}
											onChange={(val) => setFormData({ ...formData, religion: val })}
										/>
										{errors.religion && <span className="text-danger fs-11px fw-italic">{errors.religion.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Birth Place <sup className="text-danger">*</sup></label>
										<div className="form-control-wrap">
											<input
												type="text"
												{...register('birthplace', { required: "Birth Place field is required" })}
												value={formData.birthplace}
												placeholder="Enter Birth Place"
												onChange={(e) => setFormData({ ...formData, birthplace: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.birthplace && <span className="text-danger fs-11px fw-italic">{errors.birthplace.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Birth Date <sup className="text-danger">*</sup></label>
										<div className="form-control-wrap">
											<DatePicker
												selected={formData.birthdate}
												{...register('birthdate', { required: "Birth Date field is required" })}
												className="form-control date-picker"
												placeholderText="Enter Birth Date"
												onChange={(val) => setFormData({ ...formData, birthdate: val })}
												dateFormat={"dd MMMM Y"}
												maxDate={new Date()}
												minDate={moment().subtract(56, 'year').toDate()}
												showMonthDropdown
												showYearDropdown
												scrollableYearDropdown
												dropdownMode="select"
											/>
										</div>
										{errors.birthdate && <span className="text-danger fs-11px fw-italic">{errors.birthdate.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">No. KTP <sup className="text-danger">*</sup></label>
										<div className="form-control-wrap">
											<input
												type="number"
												{...register('ktp', { required: "No. KTP field is required" })}
												value={formData.ktp}
												placeholder="Enter No. KTP"
												onChange={(e) => setFormData({ ...formData, ktp: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.ktp && <span className="text-danger fs-11px fw-italic">{errors.ktp.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">No. KK (Kartu Keluarga)</label>
										<div className="form-control-wrap">
											<input
												type="text"
												value={formData.kk}
												placeholder="Enter No. KK (Optional)"
												className="form-control"
												onChange={(e) => setFormData({ ...formData, kk: e.target.value })}
											/>
										</div>
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Status PTKP <sup className="text-danger">*</sup></label>
										<RSelect
											options={statuses.map((status) => ({ label: status.status_name, value: status.status_id }))}
											value={formData.ptkp}
											placeholder="Select Marital Status"
											{...register('ptkp', { required: "Marital Status field is required" })}
											onChange={(val) => setFormData({ ...formData, ptkp: val })}
										/>
										{errors.ptkp && <span className="text-danger fs-11px fw-italic">{errors.ptkp.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">NPWP</label>
										<div className="form-control-wrap">
											<input
												type="text"
												value={formData.npwp}
												placeholder="Enter No. NPWP (Optional)"
												onChange={(e) => setFormData({ ...formData, npwp: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.npwp && <span className="text-danger fs-11px fw-italic">{errors.npwp.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Phone Number</label>
										<div className="form-control-wrap">
											<input
												type="number"
												value={formData.phone}
												placeholder="Enter Phone Number (Optional)"
												onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
												className="form-control"
											/>
										</div>
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Email <sup className="text-danger">*</sup></label>
										<div className="form-control-wrap">
											<input
												type="email"
												{...register('email', { required: "Email field is required" })}
												value={formData.email}
												placeholder="Enter Email"
												onChange={(e) => setFormData({ ...formData, email: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.email && <span className="text-danger fs-11px fw-italic">{errors.email.message}</span>}
									</div>
								</Col>
								<Col md="12">
									<div className="form-group">
										<label className="form-label">Address</label>
										<div className="form-control-wrap">
											<textarea
												value={formData.address ?? ''}
												placeholder="Enter Address (Optional)"
												onChange={(e) => setFormData({ ...formData, address: e.target.value })}
												className="form-control-xl form-control no-resize"
											/>
										</div>
									</div>
								</Col>
								<Col md="12">
									<div className=" mb-0  pt-2 mt-2 text-center mb-4">
										<h5>Professional Information</h5>
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Company <sup className="text-danger">*</sup></label>
										<RSelect
											options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, groups: company.groups, positions: company.positions }))}
											value={formData.company}
											placeholder="Select Company"
											{...register('company', { required: "Company field is required" })}
											onChange={(val) => handleCompanyChange(val)}
										/>
										{errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Group <sup className="text-danger">*</sup></label>
										<RSelect
											placeholder="Select Group"
											isDisabled={groups.length == 0}
											options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id, extras: group.branches }))}
											{...register('group', { required: "Group field is required" })}
											value={formData.group}
											onChange={(val) => handleGroupChange(val)}
										/>
										{errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Branch <sup className="text-danger">*</sup></label>
										<RSelect
											placeholder="Select Branch"
											isDisabled={branches.length == 0}
											options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id, extras: branch.subbranches }))}
											{...register('branch', { required: "Branch field is required" })}
											value={formData.branch}
											onChange={(val) => handleBranchChange(val)}
										/>
										{errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Sub Branch</label>
										<RSelect
											placeholder="Select Sub Branch (Optional)"
											isDisabled={subBranches.length == 0}
											options={subBranches.map((subbranch) => ({ label: subbranch.subbranch_name, value: subbranch.subbranch_id }))}
											value={formData.subBranch}
											onChange={(val) => setFormData({ ...formData, subBranch: val })}
										/>
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Position <sup className="text-danger">*</sup></label>
										<RSelect
											placeholder="Select Position"
											isDisabled={positions.length == 0}
											options={positions.map((position) => ({ label: position.position_name, value: position.position_id }))}
											{...register('position', { required: "Position field is required" })}
											value={formData.position}
											onChange={(val) => setFormData({ ...formData, position: val })}
										/>
										{errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Join Date <sup className="text-danger">*</sup></label>
										<DatePicker
											selected={formData.joinDate}
											{...register('joinDate', { required: "Join Date field is required" })}
											className="form-control date-picker"
											placeholderText="Enter Join date"
											onChange={(val) => setFormData({ ...formData, joinDate: val })}
											dateFormat={"dd MMMM Y"}
											maxDate={moment().add(5, 'year').toDate()}
											minDate={moment().subtract(56, 'year').toDate()}
											showMonthDropdown
											showYearDropdown
											scrollableYearDropdown
											dropdownMode="select"
										/>
										{errors.joinDate && <span className="text-danger fs-11px fw-italic">{errors.joinDate.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Start Contract <sup className="text-danger">*</sup></label>
										<DatePicker
											selected={formData.startContractDate}
											{...register('startContractDate', { required: "Start Contract field is required" })}
											className="form-control date-picker"
											placeholderText="Enter Start Contract"
											onChange={(val) => setFormData({ ...formData, startContractDate: val })}
											dateFormat={"dd MMMM Y"}
											maxDate={moment().add(5, 'year').toDate()}
											minDate={moment().subtract(56, 'year').toDate()}
											showMonthDropdown
											showYearDropdown
											scrollableYearDropdown
											dropdownMode="select"
										/>
										{errors.startContractDate && <span className="text-danger fs-11px fw-italic">{errors.startContractDate.message}</span>}
									</div>
								</Col>
								<Col md="6">
									<div className="form-group">
										<label className="form-label">End Contract <sup className="text-danger">*</sup></label>
										<DatePicker
											selected={formData.endContractDate}
											{...register('endContractDate', { required: "End Contract field is required" })}
											className="form-control date-picker"
											placeholderText="Enter End Contract"
											onChange={(val) => setFormData({ ...formData, endContractDate: val })}
											dateFormat={"dd MMMM Y"}
											maxDate={moment().add(5, 'year').toDate()}
											minDate={moment().subtract(56, 'year').toDate()}
											showMonthDropdown
											showYearDropdown
											scrollableYearDropdown
											dropdownMode="select"
										/>
										{errors.endContractDate && <span className="text-danger fs-11px fw-italic">{errors.endContractDate.message}</span>}
									</div>
								</Col>
								<hr />
								<Col size="12" className="mt-1">
									<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
										<li>
											<Button color="primary" size="md" type="submit" disabled={isLoading}>
												{isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
											</Button>
										</li>
										<li>
											<a
												href="#cancel"
												onClick={(ev) => {
													ev.preventDefault();
													closeModal();
												}}
												className="link link-light"
											>
												Cancel
											</a>
										</li>
									</ul>
								</Col>
							</Form>
						</div>
					)}
				</div>
			</ModalBody>
		</Modal>
	);
};
export default CreateModal;
