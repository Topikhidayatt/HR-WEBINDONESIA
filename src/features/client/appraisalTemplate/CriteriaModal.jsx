import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";

const CriteriaModal = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
	const { register, handleSubmit, reset, formState: { errors } } = useForm();

	useEffect(() => {
		reset({
			criteria: defaultValue?.criteria || "",
			criteriaId: defaultValue?.criteriaId || null,
		});
	}, [defaultValue, modal, reset]);

	const onSubmitForm = (data) => {
		onSubmit(data);
	};

	const isEditMode = defaultValue?.criteriaId !== undefined;

	return (
		<Modal isOpen={modal} toggle={closeModal} className="modal-dialog-centered" size="sm">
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
					<h5 className="title">{isEditMode ? "Edit Criteria" : "Create Criteria"}</h5>

					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
							<Col md="12">
								<div className="form-group">
									<label htmlFor="criteria" className="form-label">Criteria <span className="text-danger">*</span></label>
									<input
										type="text"
										id="criteria"
										className="form-control"
										{...register('criteria', { required: "Criteria field is required", min: 1 })}
									/>
									{errors.criteria && <span className="text-danger fs-11px fw-italic">{errors.criteria.message}</span>}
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

export default CriteriaModal;
