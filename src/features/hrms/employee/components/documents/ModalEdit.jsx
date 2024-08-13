import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../../../components/Component";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
	useEffect(() => {
		reset(formData);
	}, [formData]);

	const { reset, handleSubmit, formState: { errors } } = useForm();

	const handleFileChange = (event, id) => {
		const file = event.target.files[0];

		if (file) {
			const fileType = file.type;
			if (fileType.startsWith('image/') || fileType === 'application/pdf') {
				// Valid file type
				setFormData({ ...formData, [`document-${id}`]: file });
			}
		}
	};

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
					<h5 className="title">Edit Documents Information</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
							<Col size="12">
								<div className="form-group">
									<label className="form-label">Ijazah</label>
									<div className="form-control-wrap">
										<div className="form-file">
											<input
												type="file"
												accept=".jpg, .jpeg, .png, .pdf"
												className="btn btn-outline-light form-control"
												id="customMultipleFiles"
												onChange={(event) => handleFileChange(event, 1)}
											/>
										</div>
									</div>
									{errors.document && <span className="text-danger fs-11px fw-italic">{errors.document.message}</span>}
								</div>
							</Col>
							<Col size="12">
								<div className="form-group">
									<label className="form-label">Panduan</label>
									<div className="form-control-wrap">
										<div className="form-file">
											<input
												type="file"
												accept=".jpg, .jpeg, .png, .pdf"
												className="btn btn-outline-light form-control"
												id="customMultipleFiles"
												onChange={(event) => handleFileChange(event, 2)}
											/>
										</div>
									</div>
									{errors.document && <span className="text-danger fs-11px fw-italic">{errors.document.message}</span>}
								</div>
							</Col>
							<Col size="12">
								<div className="form-group">
									<label className="form-label">Nota</label>
									<div className="form-control-wrap">
										<div className="form-file">
											<input
												type="file"
												accept=".jpg, .jpeg, .png, .pdf"
												className="btn btn-outline-light form-control"
												id="customMultipleFiles"
												onChange={(event) => handleFileChange(event, 3)}
											/>
										</div>
									</div>
									{errors.document && <span className="text-danger fs-11px fw-italic">{errors.document.message}</span>}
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
		</Modal>
	);
};
export default ModalEdit;
