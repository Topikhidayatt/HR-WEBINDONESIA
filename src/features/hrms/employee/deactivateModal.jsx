import React, { forwardRef, useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner, ModalFooter } from "reactstrap";

import { useLazyPermitTypeListQuery } from "./permitApi";
import { useLazyEmployeeMiscListQuery } from "@utils/miscRegionalApi";
import { Button, Col, Icon, RSelect, Row } from "@components/Component";

const DeactivateModal = ({ modal, closeModal }) => {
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
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered">
			<ModalBody className="modal-body-lg text-center">
			<div className="nk-modal">
				<Icon className="nk-modal-icon icon-circle icon-circle-xxl ni ni-upload bg-success"></Icon>
				<h4 className="nk-modal-title">Mass Deactivate Employee!</h4>
				<div className="nk-modal-text">
				<div className="caption-text">
					Please select Company and Group
				</div>
				<Row className="my-4">
					<Col md="6">
						<div className="form-group">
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
				</Row>
				<div className="caption-text">
					Id Company <strong>123</strong> - 	ID Group <strong>123</strong>
				</div>
				<span className="sub-text-sm">
					Please Download Import Template for Add New Employee.{" "}
					<a href="#link" onClick={(ev) => ev.preventDefault()}>
					{" "}
					Click here
					</a>
				</span>
				</div>
				<div className="form-group">
					<label className="form-label">Upload File</label>
					<div className="form-control-wrap">
						<div className="form-file">
							<input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={handleFileChange} />
						</div>
					</div>
					{errors.phone && <span className="invalid">{errors.phone.message}</span>}
				</div>
				<div className="nk-modal-action">
				<Button color="primary" size="lg" className="btn-mw" onClick={() => closeModal()}>
					Update
				</Button>
				<Button color="light" size="lg" className="btn-mw ms-2" onClick={() => closeModal()}>
					Cancel
				</Button>
				</div>
			</div>
			</ModalBody>
			<ModalFooter className="bg-light">
			<div className="text-center w-100">
				<p><strong>Cantumkan ID Company dan ID Group sesuai yang tertera diatas!</strong></p>
			</div>
			</ModalFooter>
		</Modal>
	);
};
export default DeactivateModal;
