import React, { forwardRef, useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyPermitTypeListQuery } from "./permitApi";
import { useLazyEmployeeMiscListQuery } from "@utils/miscRegionalApi";
import { Button, Col, Icon, RSelect } from "@components/Component";

const AddModal = ({ modal, closeModal }) => {
	const [employees, setEmployees] = useState([]);
	const [permits, setPermits] = useState([]);

	const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();
	const [getLeaveTypeAPI] = useLazyPermitTypeListQuery();

	const [formData, setFormData] = useState([]);

	const [isLoadingData, setIsLoadingData] = useState(false);

	const getData = async () => {
		const { data: permits } = await getLeaveTypeAPI();
		const { data: employees } = await getEmployeeAPI();
		setEmployees(employees);
		setPermits(permits);
	}

	const onSubmit = () => {

	}

	useEffect(() => {
		if (modal) {
			getData();
		} else {
			setEmployees([]);
		}

		reset(formData)
	}, [modal, formData]);

	const { reset, register, handleSubmit, formState: { errors } } = useForm();

	const handleFileChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const fileType = file.type;
			if (fileType.startsWith('image/') || fileType === 'application/pdf') {
				// Valid file type
				setFormData({ ...formData, file });
			}
		}
	};

	const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
		<div onClick={onClick} ref={ref}>
			<div className="form-icon form-icon-left">
				<Icon name="calendar"></Icon>
			</div>
			<input className="form-control date-picker" type="text" value={value} onChange={onChange} />
		</div>
	));

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="lg">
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
					{(employees.length == 0) ? <div className="text-center py-5"><Spinner color="dark" /></div> : <div className="mt-4">
						<Form className="row gy-2" noValidate onSubmit={handleSubmit(onSubmit)}>							
							<Col md="12">
								<div className="fs-5 mb-0">Personal Information</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Full Name</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.name} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">NIP</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.nip} placeholder="Empty for autogenerate" />
									</div>
									{errors.nip && <span className="text-danger fs-11px fw-italic">{errors.nip.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Gender</label>
									<RSelect
										options={[
											{value: 'Laki-laki', label: 'Laki-laki'},
											{value: 'Perempuan', label: 'Perempuan'},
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
									<label className="form-label">Religion</label>
									<RSelect
										options={[
											{value: 'Islam', label: 'Islam'},
											{value: 'Kristen', label: 'Kristen'},
											{value: 'Khatolik', label: 'Khatolik'},
											{value: 'Hindu', label: 'Hindu'},
											{value: 'Budha', label: 'Budha'},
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
									<label className="form-label">Birth Place</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.birthplace} />
									</div>
									{errors.birthplace && <span className="text-danger fs-11px fw-italic">{errors.birthplace.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Birth Date</label>
									<div className="form-control-wrap">
										<DatePicker
											selected={formData.start}
											{...register('start', { required: "Start Date field is required" })}
											className="form-control date-picker"
											onChange={(val) => setFormData({ ...formData, start: val })}
											dateFormat={"dd MMMM Y"}
										/>
									</div>
									{errors.birthplace && <span className="text-danger fs-11px fw-italic">{errors.birthplace.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">No. KTP</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.name} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">No. KK (Kartu Keluarga)</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.name} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">PTKP Status</label>
									<RSelect
										options={permits && permits.map((permit) => ({ value: permit.company_permit_id, label: permit.company_permit_name }))}
										value={formData.type}
										placeholder="Select Type"
										{...register('type', { required: "Type field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">NPWP</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.name} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Phone Number</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.name} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Email</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control" value={formData.name} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="12">
								<div className="form-group">
									<label className="form-label">Address</label>
									<div className="form-control-wrap">
										<textarea className="form-control">{formData.name}</textarea>
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							
							<Col md="12">
							<div className="fs-5 mb-0 border-top pt-2 mt-2">Professional Information</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Company</label>
									<RSelect
										options={permits && permits.map((permit) => ({ value: permit.company_permit_id, label: permit.company_permit_name }))}
										value={formData.type}
										placeholder="Select Company"
										{...register('type', { required: "Company field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Group</label>
									<RSelect
										options={permits && permits.map((permit) => ({ value: permit.company_permit_id, label: permit.company_permit_name }))}
										value={formData.type}
										placeholder="Select Group"
										{...register('type', { required: "Group field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Branch</label>
									<RSelect
										options={permits && permits.map((permit) => ({ value: permit.company_permit_id, label: permit.company_permit_name }))}
										value={formData.type}
										placeholder="Select Branch"
										{...register('type', { required: "Branch field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Sub Branch</label>
									<RSelect
										options={permits && permits.map((permit) => ({ value: permit.company_permit_id, label: permit.company_permit_name }))}
										value={formData.type}
										placeholder="Select Sub Branch"
										{...register('type', { required: "Sub Branch field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Position</label>
									<RSelect
										options={permits && permits.map((permit) => ({ value: permit.company_permit_id, label: permit.company_permit_name }))}
										value={formData.type}
										placeholder="Select Position"
										{...register('type', { required: "Position field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Join Date</label>
									<DatePicker
										selected={formData.start}
										{...register('start', { required: "Start Date field is required" })}
										className="form-control date-picker"
										onChange={(val) => setFormData({ ...formData, start: val })}
										dateFormat={"dd MMMM Y"}
									/>
									{errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Start Contract</label>
									<DatePicker
										selected={formData.start}
										{...register('start', { required: "Start Date field is required" })}
										className="form-control date-picker"
										onChange={(val) => setFormData({ ...formData, start: val })}
										dateFormat={"dd MMMM Y"}
									/>
									{errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">End Contract</label>
									<DatePicker
										selected={formData.end}
										{...register('end', { required: "End Date field is required" })}
										className="form-control date-picker"
										onChange={(val) => setFormData({ ...formData, end: val })}
										dateFormat={"dd MMMM Y"}
									/>
									{errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
								</div>
							</Col>
							<hr />

							<Col size="12">
								<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
									<li>
										<Button color="primary" size="md" type="submit" disabled={isLoadingData}>
											{isLoadingData? <Spinner color="light" size={"sm"} /> : "Submit"}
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
					</div>}
				</div>
			</ModalBody>
		</Modal>
	);
};
export default AddModal;
