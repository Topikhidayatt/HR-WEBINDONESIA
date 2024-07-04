import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";
import { RSelect } from "../../../components/Component";

const QuestionModal = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
	const { register, handleSubmit, reset, formState: { errors }, getValues } = useForm();

	useEffect(() => {
		reset({
			questionId: defaultValue?.questionId || null,
			type: defaultValue?.type || null,
			title: defaultValue?.title || null,
			choices: defaultValue?.choices || null,
		});
	}, [defaultValue, modal, reset]);

	const onSubmitForm = (data) => {
		onSubmit(data);
	};

	const isEditMode = defaultValue?.questionId !== undefined;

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
					<h5 className="title">{isEditMode ? "Edit Question" : "Create Question"}</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
							<Col md="12">
								<div className="form-group">
									<label htmlFor="type" className="form-label">Type <sup className="text-danger fw-italic">*</sup></label>
									<RSelect
										placeholder="Select Type"
										options={[
											{ label: 'Paragraph', value: 'Paragraph' },
											{ label: 'Choice', value: 'Choice' },
										]}
										value={getValues('type') || defaultValue?.type}
										{...register('type', { required: "Type field is required" })}
										onChange={(value) => {
											reset({ ...getValues(), type: value, choices: null })
										}}
									/>
									{errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
								</div>
							</Col>
							<Col md="12">
								<div className="form-group">
									<label htmlFor="title" className="form-label">Title <span className="text-danger">*</span></label>
									<input
										className="form-control"
										placeholder="Title Description"
										{...register('title', { required: "Title field is required" })}
									/>
									{errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
								</div>
							</Col>
							{getValues('type')?.value == 'Choice' && (
								<Col md="12 mt-2">
									<label className="form-label">Choices <span className="text-danger">*</span></label>
									<div className="form-group">
										<div className="input-group">
											<div className="input-group-append">
												<span className="input-group-text fw-bold">A</span>
											</div>
											<input
												className="form-control"
												placeholder="Choice A"
												{...register('choices[A]', { required: "Choice A field is required", min: 1, max: 100 })}
											/>
										</div>
										{errors.choices?.A && <span className="text-danger fs-11px fw-italic">{errors.choices?.A?.message}</span>}
										<div className="input-group mt-3">
											<div className="input-group-append">
												<span className="input-group-text fw-bold">B</span>
											</div>
											<input
												className="form-control"
												placeholder="Choice B"
												{...register('choices[B]', { required: "Choice B field is required", min: 1, max: 100 })}
											/>
										</div>
										{errors.choices?.B && <span className="text-danger fs-11px fw-italic">{errors.choices?.B?.message}</span>}
										<div className="input-group mt-3">
											<div className="input-group-append">
												<span className="input-group-text fw-bold">C</span>
											</div>
											<input
												className="form-control"
												placeholder="Choice C"
												{...register('choices[C]', { required: "Choice C field is required", min: 1, max: 100 })}
											/>
										</div>
										{errors.choices?.C && <span className="text-danger fs-11px fw-italic">{errors.choices?.C?.message}</span>}
										<div className="input-group mt-3">
											<div className="input-group-append">
												<span className="input-group-text fw-bold">D</span>
											</div>
											<input
												className="form-control"
												placeholder="Choice D"
												{...register('choices[D]', { required: "Choice D field is required", min: 1, max: 100 })}
											/>
										</div>
										{errors.choices?.D && <span className="text-danger fs-11px fw-italic">{errors.choices?.D?.message}</span>}
										<div className="input-group mt-3">
											<div className="input-group-append">
												<span className="input-group-text fw-bold">
													E
												</span>
											</div>
											<input
												className="form-control"
												placeholder="Choice E"
												{...register('choices[E]', { required: "Choice E field is required", min: 1, max: 100 })}
											/>
										</div>
										{errors.choices?.E && <span className="text-danger fs-11px fw-italic">{errors.choices?.E?.message}</span>}
									</div>
								</Col>
							)}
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

export default QuestionModal;
