import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyStatusPTKPQuery } from "../../../../../utils/miscHrmsApi";
import { Button, Col, Icon, RSelect } from "../../../../../components/Component";
import moment from "moment";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
	const [statuses, setStatuses] = useState([]);

	const [getStatusPTKPApi] = useLazyStatusPTKPQuery();

	const getData = async () => {
		try {
			const { data } = await getStatusPTKPApi();
			setStatuses(data);
		} catch (error) {
			console.log(error);
		}
	}

	useEffect(() => {
		if (modal) {
			getData();
		}
	}, [modal]);

	useEffect(() => {
		reset(formData);
	}, [formData]);

	const { reset, register, handleSubmit, formState: { errors } } = useForm();

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="lg">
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
					<h5 className="title">Edit Personal Information</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Name <sup className="text-danger fw-italic">*</sup></label>
									<input
										type="text"
										{...register('name', { required: "Name field is required" })}
										value={formData.name}
										placeholder="Enter Name"
										onChange={(e) => setFormData({ ...formData, name: e.target.value })}
										className="form-control"
									/>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Gender <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										options={[
											{ label: 'Laki-Laki', value: 'Laki-Laki' },
											{ label: 'Perempuan', value: 'Perempuan' },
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
									<label className="form-label">No KTP <sup className="text-danger fw-italic">*</sup></label>
									<input
										type="number"
										{...register('ktp', { required: "No KTP field is required" })}
										value={formData.ktp}
										placeholder="Enter No KTP"
										onChange={(e) => setFormData({ ...formData, ktp: e.target.value })}
										className="form-control"
									/>
									{errors.ktp && <span className="text-danger fs-11px fw-italic">{errors.ktp.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">No KK <sup className="text-danger fw-italic">*</sup></label>
									<input
										type="number"
										{...register('kk', { required: "No KK field is required" })}
										value={formData.kk}
										placeholder="Enter No KK"
										onChange={(e) => setFormData({ ...formData, kk: e.target.value })}
										className="form-control"
									/>
									{errors.kk && <span className="text-danger fs-11px fw-italic">{errors.kk.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Birthplace <sup className="text-danger fw-italic">*</sup></label>
									<input
										type="text"
										{...register('birthplace', { required: "Birthplace field is required" })}
										value={formData.birthplace}
										placeholder="Enter Birthplace"
										onChange={(e) => setFormData({ ...formData, birthplace: e.target.value })}
										className="form-control"
									/>
									{errors.birthplace && <span className="text-danger fs-11px fw-italic">{errors.birthplace.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Birthdate <sup className="text-danger fw-italic">*</sup></label>
									<DatePicker
										placeholderText="Birthdate"
										{...register('birthdate', { required: "Birthdate field is required" })}
										selected={formData.birthdate != 'Invalid Date' ? formData.birthdate : new Date()}
										showMonthDropdown
										showYearDropdown
										scrollableYearDropdown
										dropdownMode="select"
										maxDate={new Date()}
										minDate={moment().subtract(100, 'year').toDate()}
										onChange={(val) => setFormData({ ...formData, birthdate: val })}
										className="form-control date-picker"
										dateFormat="dd MMMM y"
									/>
									{errors.birthdate && <span className="text-danger fs-11px fw-italic">{errors.birthdate.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Status PTKP <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										options={statuses.map((status) => ({ label: status.status_name, value: status.status_id }))}
										value={formData.status}
										placeholder="Select Status PTKP"
										{...register('status', { required: "Status PTKP field is required" })}
										onChange={(val) => setFormData({ ...formData, status: val })}
									/>
									{errors.status && <span className="text-danger fs-11px fw-italic">{errors.status.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">NPWP <sup className="text-danger fw-italic">*</sup></label>
									<input
										type="number"
										{...register('npwp', { required: "NPWP field is required" })}
										value={formData.npwp}
										placeholder="Enter NPWP"
										onChange={(e) => setFormData({ ...formData, npwp: e.target.value })}
										className="form-control"
									/>
									{errors.npwp && <span className="text-danger fs-11px fw-italic">{errors.npwp.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Religion <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										options={[
											{ label: 'Islam', value: 'islam' },
											{ label: 'Kristen', value: 'kristen' },
											{ label: 'Katholik', value: 'katholik' },
											{ label: 'Budha', value: 'budha' },
											{ label: 'Hindu', value: 'hindu' },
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
									<label className="form-label">Tracking Employee <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										options={[
											{ label: 'Yes', value: true },
											{ label: 'No', value: false },
										]}
										value={formData.tracking}
										placeholder="Select Employee Tracking"
										{...register('religion', { required: "Employee Tracking field is required" })}
										onChange={(val) => setFormData({ ...formData, tracking: val })}
									/>
									{errors.tracking && <span className="text-danger fs-11px fw-italic">{errors.tracking.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Case <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										options={[
											{ label: 'Fraud', value: 'Fraud' },
											{ label: 'Claim', value: 'Claim' },
											{ label: 'COD', value: 'COD' },
										]}
										value={formData.case}
										placeholder="Select Case"
										onChange={(val) => setFormData({ ...formData, case: val })}
									/>
									{errors.religion && <span className="text-danger fs-11px fw-italic">{errors.religion.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Manage Task <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										options={[
											{ label: 'Yes', value: true },
											{ label: 'No', value: false },
										]}
										value={formData.manageable}
										placeholder="Select Manage Task"
										{...register('manageable', { required: "Employee Task Manage field is required" })}
										onChange={(val) => setFormData({ ...formData, manageable: val })}
									/>
									{errors.manageable && <span className="text-danger fs-11px fw-italic">{errors.manageable.message}</span>}
								</div>
							</Col>
							<Col size="12">
								<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
									<li>
										<Button color="primary" size="md" type="submit" disabled={isLoading}>
											{isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
										</Button>
									</li>
									<li>
										<Button
											onClick={(ev) => {
												ev.preventDefault();
												closeModal();
											}}
											className="link link-light"
										>
											Cancel
										</Button>
									</li>
								</ul>
							</Col>
						</Form>
					</div>
				</div>
			</ModalBody>
		</Modal >
	);
};
export default ModalEdit;
