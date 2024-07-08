import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../components/Component";

const OvertimeManagementModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
	useEffect(() => {
		reset(formData)
	}, [modal, formData]);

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
					<h5 className="title">{formData?.overtime_id == undefined ? 'Add' : 'Edit'} Overtime Management</h5>
					<div className="mt-4">
						<Form className="gy-4" onSubmit={handleSubmit(onSubmit)}>
							<div className="row mt-4">
								<Col md="4">
									<div className="form-group">
										<label className="form-label">Overtime Name <span className="text-danger">*</span></label>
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
								<Col md="4">
									<div className="form-group">
										<label className="form-label">Maximum Overtime Per Month <span className="text-danger">*</span></label>
										<div className="input-group">
											<input
												type="number"
												{...register('max', { required: "Maximum Overtime Per Month field is required" })}
												value={formData.max}
												placeholder="Enter Max Overtime"
												onChange={(e) => setFormData({ ...formData, max: e.target.value })}
												className="form-control"
											/>
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Hours
												</span>
											</div>
										</div>
										{errors.max && <span className="invalid">{errors.max.message}</span>}
									</div>
								</Col>
								<Col md="4">
									<div className="form-group">
										<label className="form-label">Overtime Rate <span className="text-danger">*</span></label>
										<RSelect
											options={[
												{ label: 'Fix Rate', value: 1 },
												{ label: 'Standard', value: 0 },
											]}
											{...register('rate', { required: "Overtime Rate field is required" })}
											placeholder="Select Overtime Rate"
											value={formData.rate}
											onChange={(val) => setFormData({ ...formData, rate: val })}
										/>
										{errors.rate && <span className="text-danger fs-11px fw-italic">{errors.rate.message}</span>}
									</div>
								</Col>

							</div>
							<div className="row align-end">
								<Col md="4">
									<div className="form-control-wrap">
										<label className="form-label">Weekday <span className="text-danger">*</span></label>
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													Hours 1
												</span>
											</div>
											<input
												type="text"
												{...register('weekdayFirstHours', { required: "Weekday First Hours field is required" })}
												value={formData.weekdayFirstHours}
												placeholder="Enter Weekday First Hours"
												onChange={(e) => setFormData({ ...formData, weekdayFirstHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.weekdayFirstHours && <span className="text-danger fs-11px fw-italic">{errors.weekdayFirstHours.message}</span>}
									</div>
								</Col>
								<Col md="4">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'Hours 2 >'}
												</span>
											</div>
											<input
												type="text"
												{...register('weekdaySecondHours', { required: "Weekday Second Hours Value field is required" })}
												value={formData.weekdaySecondHours}
												placeholder="Enter Weekday Second Hours"
												onChange={(e) => setFormData({ ...formData, weekdaySecondHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.weekdaySecondHours && <span className="text-danger fs-11px fw-italic">{errors.weekdaySecondHours.message}</span>}
									</div>
								</Col>
								{formData?.rate?.value == 1 && (
									<Col md="4">
										<div className="form-control-wrap">
											<label className="form-label">Fix Rate Value <span className="text-danger">*</span></label>
											<div className="input-group">
												<div className="input-group-prepend">
													<span className="input-group-text" id="basic-addon4">
														Rp.
													</span>
												</div>
												<input
													type="text"
													{...register('fixRate', { required: "Fix Rate field is required" })}
													value={formData.fixRate}
													placeholder="Enter Fix Rate"
													onChange={(e) => setFormData({ ...formData, fixRate: e.target.value })}
													className="form-control"
												/>
											</div>
											{errors.fixRate && <span className="text-danger fs-11px fw-italic">{errors.fixRate.message}</span>}
										</div>
									</Col>
								)}
							</div>
							<div className="row align-end">
								<Col md="4">
									<div className="form-control-wrap">
										<label className="form-label">Weekend <span className="text-danger">*</span></label>
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'> Hours 8'}
												</span>
											</div>
											<input
												type="text"
												{...register('weekendFirstHours', { required: "Weekend First Hours field is required" })}
												value={formData.weekendFirstHours}
												placeholder="Enter Weekend First Hours"
												onChange={(e) => setFormData({ ...formData, weekendFirstHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.weekendFirstHours && <span className="text-danger fs-11px fw-italic">{errors.weekendFirstHours.message}</span>}
									</div>
								</Col>
								<Col md="4">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'Hours 9'}
												</span>
											</div>
											<input
												type="text"
												{...register('weekendSecondHours', { required: "Weekend Second Hours field is required" })}
												value={formData.weekendSecondHours}
												placeholder="Enter Weekend Second Hours"
												onChange={(e) => setFormData({ ...formData, weekendSecondHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.weekendSecondHours && <span className="text-danger fs-11px fw-italic">{errors.weekendSecondHours.message}</span>}
									</div>
								</Col>
								<Col md="4">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'Hours 10 >'}
												</span>
											</div>
											<input
												type="text"
												{...register('weekendThirdHours', { required: "Weekend Third Hours field is required" })}
												value={formData.weekendThirdHours}
												placeholder="Enter Weekend Third Hours"
												onChange={(e) => setFormData({ ...formData, weekendThirdHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.weekendThirdHours && <span className="text-danger fs-11px fw-italic">{errors.weekendThirdHours.message}</span>}
									</div>
								</Col>
							</div>
							<div className="row align-end">
								<Col md="4">
									<div className="form-control-wrap">
										<label className="form-label">Holiday <span className="text-danger">*</span></label>
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'> Hours 5'}
												</span>
											</div>
											<input
												type="text"
												{...register('holidayFirstHours', { required: "Holiday First Hours field is required" })}
												value={formData.holidayFirstHours}
												placeholder="Enter Holiday First Hours"
												onChange={(e) => setFormData({ ...formData, holidayFirstHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.holidayFirstHours && <span className="text-danger fs-11px fw-italic">{errors.holidayFirstHours.message}</span>}
									</div>
								</Col>
								<Col md="4">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'Hours 6'}
												</span>
											</div>
											<input
												type="text"
												{...register('holidaySecondHours', { required: "Holiday Second Hours field is required" })}
												value={formData.holidaySecondHours}
												placeholder="Enter Holiday Second Hours"
												onChange={(e) => setFormData({ ...formData, holidaySecondHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.holidaySecondHours && <span className="text-danger fs-11px fw-italic">{errors.holidaySecondHours.message}</span>}
									</div>
								</Col>
								<Col md="4">
									<div className="form-control-wrap">
										<div className="input-group">
											<div className="input-group-prepend">
												<span className="input-group-text" id="basic-addon4">
													{'Hours 7 >'}
												</span>
											</div>
											<input
												type="text"
												{...register('holidayThirdHours', { required: "Holiday Third Hours field is required" })}
												value={formData.holidayThirdHours}
												placeholder="Enter Holiday Third Hours"
												onChange={(e) => setFormData({ ...formData, holidayThirdHours: e.target.value })}
												className="form-control"
											/>
										</div>
										{errors.holidayThirdHours && <span className="text-danger fs-11px fw-italic">{errors.holidayThirdHours.message}</span>}
									</div>
								</Col>
							</div>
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
export default OvertimeManagementModal;
