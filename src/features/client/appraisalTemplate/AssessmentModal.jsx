import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";

const AssessmentModal = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
	const { register, handleSubmit, reset, formState: { errors } } = useForm();

	useEffect(() => {
		reset({
			criteriaId: defaultValue?.criteriaId || null,
			assessmentId: defaultValue?.assessmentId || null,
			assessment: defaultValue?.assessment || "",
			value: defaultValue?.assessmentValue || null,
			number: defaultValue?.number || 0,
		});
	}, [defaultValue, modal, reset]);

	const onSubmitForm = (data) => {
		onSubmit(data);
	};

	const isEditMode = defaultValue?.assessmentId !== undefined;

	return (
		<Modal isOpen={modal} toggle={closeModal} className="modal-dialog-centered" size="md">
			<ModalBody>
				<a
					href="#cancel"
					onClick={(ev) => {
						ev.preventDefault();
						closeModal();
					}}
					className="close"
				>
					<Icon name="cross-sm" />
				</a>
				<div className="p-2">
					<h5 className="title">{isEditMode ? "Edit Assessment" : "Create Assessment"}</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
							<Col md="12">
								<div className="form-group">
									<label htmlFor="assessment" className="form-label">Assessment <span className="text-danger">*</span></label>
									<textarea
										placeholder="Assessment Description"
										className="form-control-xl form-control"
										{...register('assessment', { required: "Assessment field is required" })}
									/>
									{errors.assessment && <span className="text-danger fs-11px fw-italic">{errors.assessment.message}</span>}
								</div>
							</Col>
							<Col md="12">
								<div className="form-group">
									<label htmlFor="value" className="form-label">Rate Value <span className="text-danger">*</span></label>
									<input
										type="number"
										id="value"
										className="form-control"
										placeholder="Assessment Rate"
										max={100}
										{...register('value', { required: "Rate Value field is required", min: 1, max: 100 })}
									/>
									{errors.value && <span className="text-danger fs-11px fw-italic">{errors.value.message}</span>}
								</div>
							</Col>
							<Col md="12">
								<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
									<li>
										<Button color="primary" type="submit" disabled={isLoading}>
											{isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
										</Button>
									</li>
								</ul>
							</Col>
						</Form>
					</div>
				</div>
			</ModalBody>
		</Modal>
	);
};

export default AssessmentModal;
