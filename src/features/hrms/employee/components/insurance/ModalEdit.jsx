import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyEmployeeViewAllDocumentsQuery } from "../../active/employeeApi";
import { Button, Col, Icon } from "../../../../../components/Component";
import _ from 'lodash';
;
const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, employee }) => {
	const [documents, setDocuments] = useState([]);

	const [getEmployeeDocumentsApi] = useLazyEmployeeViewAllDocumentsQuery();

	const getData = async () => {
		try {
			const { data } = await getEmployeeDocumentsApi(employee.employee_id);
			setDocuments(data);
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

	const handleFileChange = (event, field) => {
		const file = event.target.files[0];
		if (file) {
			const fileType = file.type;
			if (fileType === 'application/pdf') {
				setFormData({ ...formData, [field]: file });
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
							{documents.map((item) => (
								<>
									<Col md="12" key={item.document_id}>
										<input
											key={item.documents_id}
											type="hidden"
											value={item.documents_id}
											name="documents[]"
											{...register(`documents.${item.documents_id}`)}
										/>
										<div className="form-group">
											<label className="form-label">{item.documents_name}</label>
											<div className="form-control-wrap col-md-12">
												<div className="form-file">
													{formData[`document-${item.documents_id}`] != null && !(formData[`document-${item.documents_id}`] instanceof File) ? (
														<div className="input-group">
															<label className="btn-outline-light form-control">
																{formData[`document-${item.documents_id}`]}
															</label>
															<div className="input-group-append">
																<Button
																	type="button"
																	onClick={() => setFormData({ ...formData, [`document-${item.documents_id}`]: null })}
																	outline color="danger"
																	className="btn-dim"
																>
																	<Icon name="trash" />
																</Button>
															</div>
														</div>
													) : (
														<input
															value={formData[`document-${item.document_id}`]}
															type="file"
															accept=".pdf"
															className="btn btn-outline-light form-control"
															id="customMultipleFiles"
															onChange={(e) => handleFileChange(e, `document-${item.documents_id}`)}
														/>
													)}
												</div>
											</div>
											{errors[`no-${item.documents_id}`] && <span className="text-danger fs-11px fw-italic">{errors[`no-${item.insurance_id}`].message}</span>}
										</div>
									</Col>
								</>
							))}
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
