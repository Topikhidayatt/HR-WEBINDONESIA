import React, { useEffect } from "react";
import DatePicker from "react-datepicker";
import {
	Icon,
	Button,
	Col,
	RSelect,
} from "../../../components/Component";
import { teamList } from "./ProjectData";
import {
	Modal,
	ModalBody,
	Form,
	Spinner
} from "reactstrap";
import { useForm } from "react-hook-form";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

	useEffect(() => {
		reset(formData)
	}, [formData]);

	const { reset, register, handleSubmit, formState: { errors } } = useForm();

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="xl">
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
					<h5 className="title">Add Overtime Management</h5>
					<div className="mt-4">
						<Form className="gy-4" onSubmit={handleSubmit(onSubmit)}>
							<div className="row mt-4">
								<Col md="3">
									<div className="form-group">
										<label className="form-label">Overtime Name <sup className="text-danger">*</sup></label>
										<input
											type="text"
											{...register('name', { required: "Overtime Name field is required" })}
											value={formData.name}
											placeholder="Enter Overtime Name"
											onChange={(e) => setFormData({ ...formData, name: e.target.value })}
											className="form-control"
										/>
										{errors.name && <span className="invalid">{errors.name.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-group">
										<label className="form-label">Maximum Overtime Per Month <sup className="text-danger">*</sup></label>
										<input
											type="number"
											{...register('max', { required: "Maximum Overtime Per Month field is required" })}
											value={formData.max}
											placeholder="Enter Max Overtime"
											onChange={(e) => setFormData({ ...formData, title: e.target.value })}
											className="form-control"
										/>
										{errors.max && <span className="invalid">{errors.max.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-group">
										<label className="form-label">Overtime Rate <sup className="text-danger">*</sup></label>
										<RSelect
											options={[
												{ label: 'Fix Rate', value: 1 },
												{ label: 'Standard', value: 0 },
											]}
											value={formData.team}
											onChange={(e) => setFormData({ ...formData, team: e })}
										/>
									</div>
								</Col>
								{formData?.rate?.value && (
									<Col md="3">
										<div className="form-control-wrap">
											<label className="form-label">Fix Rate Value <sup className="text-danger">*</sup></label>
											<div className="input-group">
												<div className="input-group-prepend">
													<span className="input-group-text" id="basic-addon4">
														Rp.
													</span>
												</div>
												<input
													type="text"
													{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
													value={formData.bumlValue}
													placeholder="Enter Overtime Meal Value"
													onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
													className="form-control"
												/>
											</div>
											{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
										</div>
									</Col>
								)}
							</div>
							<div className="row align-end">
								<Col md="3">
									<div className="form-control-wrap">
										<label className="form-label">Weekday <sup className="text-danger">*</sup></label>
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Hours 1
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="First Hours"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
							</div>
							<div className="row align-end">
								<Col md="3">
									<div className="form-control-wrap">
										<label className="form-label">Weekend <sup className="text-danger">*</sup></label>
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
							</div>
							<div className="row align-end">
								<Col md="3">
									<div className="form-control-wrap">
										<label className="form-label">Holiday <sup className="text-danger">*</sup></label>
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
								<Col md="3">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Rp.
												</span>
											</div>
											<input
												type="text"
												{...register('bumlValue', { required: "Overtime Meal Value field is required" })}
												value={formData.bumlValue}
												placeholder="Enter Overtime Meal Value"
												onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
									</div>
								</Col>
							</div>
							<Col size="12">
								<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
									<li>
										<Button color="primary" size="md" type="submit" disabled={isLoading}>
											{isLoading ? <Spinner color="light" size={"sm"} /> : "Create"}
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
export default AddModal;
