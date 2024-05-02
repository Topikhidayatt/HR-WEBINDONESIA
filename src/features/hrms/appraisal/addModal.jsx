import React, { useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyLeaveTypeListQuery } from "./leaveApi";
import { Button, Col, Icon, RSelect } from "@components/Component";
import { useLazyEmployeeMiscListQuery } from "@utils/miscRegionalApi";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
	const [employees, setEmployees] = useState([]);
	const [leaves, setLeaves] = useState([]);

	const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();
	const [getLeaveTypeAPI] = useLazyLeaveTypeListQuery();

	const getData = async () => {
		const { data: leaves } = await getLeaveTypeAPI();
		const { data: employees } = await getEmployeeAPI();
		setEmployees(employees);
		setLeaves(leaves);
	}

	const onRangeChange = (dates) => {
        const [start, end] = dates;        
        setFormData({ ...formData, startJoin: start, endDate: end });
    };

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

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} modalClassName="zoom" size="md">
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
					<h5 className="title">Add Employee Appraisal</h5>
					{(employees.length == 0) ? <div className="text-center py-5"><Spinner color="dark" /></div> : <div className="mt-4">
						<Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Employee</label>
									<div className="form-control-wrap">
										<RSelect
											options={employees.map((employee) => ({
												value: employee.employee_id,
												label: `(${employee.employee_nip}) ${employee.employee_name}`
											}))}
											placeholder="Select Employee"
											{...register('employee', { required: "Employee field is required" })}
											value={formData.employee}
											onChange={(val) => setFormData({ ...formData, employee: val })}
										/>
									</div>
									{errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Appraisal Template</label>
									<RSelect
										options={[
											{label: 'Contoh Template', value: 1}
										]}
										value={formData.type}
										placeholder="Select Appraisal Template"
										{...register('type', { required: "Appraisal Template field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Status Karyawan</label>
									<RSelect
										options={[
											{label: 'PKWT', value: 1},
											{label: 'PKWTT', value: 2},
											{label: 'Mitra', value: 3},
										]}
										value={formData.type}
										placeholder="Select Status"
										{...register('type', { required: "Appraisal Template field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Assessment Purpose</label>
									<RSelect
										options={[
											{label: 'Jabatan', value: 'Jabatan'},
											{label: 'Golongan', value: 'Golongan'},
											{label: 'Kwalifikasi Umum', value: 'Kwalifikasi Umum'},
											{label: 'Kwalifikasi Khusus', value: 'Kwalifikasi Khusus'},
										]}
										value={formData.type}
										placeholder="Select Status"
										{...register('type', { required: "Appraisal Template field is required" })}
										onChange={(val) => setFormData({ ...formData, type: val })}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Appraisal Periode</label>
									<DatePicker
										selected={formData.startPeriode}
										startDate={formData.startPeriode}
										endDate={formData.endPeriode}
										selectsRange
										className="form-control date-picker"
										onChange={onRangeChange}
										dateFormat={"dd MMMM Y"}
									/>
									{errors.startPeriode && <span className="text-danger fs-11px fw-italic">{errors.startPeriode.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Join/Contract Date</label>
									<DatePicker
										selected={formData.startPeriode}
										startDate={formData.startPeriode}
										endDate={formData.endPeriode}
										selectsRange
										className="form-control date-picker"
										onChange={onRangeChange}
										dateFormat={"dd MMMM Y"}
									/>
									{errors.startPeriode && <span className="text-danger fs-11px fw-italic">{errors.startPeriode.message}</span>}
								</div>
							</Col>
							
							<Col size="12">
								<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
									<li>
										<Button color="primary" size="md" type="submit" disabled={isLoadingData}>
											{isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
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
