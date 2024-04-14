import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../../components/Component";
import { useEffect } from "react";

const ModalAdd = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
	const { reset, register, handleSubmit, formState: { errors } } = useForm();

	useEffect(() => {
		reset(formData)
	}, [formData]);

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} modalClassName="zoom" size="lg">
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
					<h5 className="title">Edit Shift</h5>
					<div className="mt-4">
						<Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
							<Col md="12">
								<div className="form-group">
									<label className="form-label">Name <sup className="text-danger fw-italic">*</sup></label>
									<input
										type="text"
										value={formData.name}
										placeholder="Enter Shift Name"
										{...register('name', {
											required: "Shift Name field is required",
											maxLength: {
												value: 20,
												message: 'Shift Name maximum length is 20',
											}
										})}
										onChange={(e) => setFormData({ ...formData, name: e.target.value })}
										className="form-control"
									/>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="5">
								<div className="form-group">
									<label className="form-label">Shift Start <sup className="text-danger fw-italic">*</sup></label>
									<DatePicker
										selected={formData.start}
										{...register('start', { required: "Shift Start field is required" })}
										onChange={(val) => setFormData({ ...formData, start: val })}
										showTimeSelect
										showTimeSelectOnly
										timeIntervals={15}
										timeCaption="Time"
										dateFormat="hh:mm aa"
										className="form-control date-picker"
									/>
									{errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
								</div>
							</Col>
							<Col md="7">
								<div className="form-group">
									<label className="form-label">Shift End <sup className="text-danger fw-italic">*</sup></label>
									<div className="align-center">
										<DatePicker
											selected={formData.end}
											{...register('end', { required: "Shift End field is required" })}
											onChange={(val) => setFormData({ ...formData, end: val })}
											showTimeSelect
											showTimeSelectOnly
											timeIntervals={15}
											timeCaption="Time"
											dateFormat="hh:mm aa"
											className="form-control date-picker"
										/>
										<div className="custom-control custom-control-sm custom-switch ms-2">
											<input
												type="checkbox"
												className="custom-control-input"
												id="customSwitch2"
												checked={formData.overnight}
												onChange={(e) => setFormData({ ...formData, overnight: e.target.checked })}
											/>
											<label className="custom-control-label" htmlFor="customSwitch2"> <strong>Overnight</strong></label>
										</div>
									</div>
									{errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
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
					</div>
				</div>
			</ModalBody>
		</Modal>
	);
};
export default ModalAdd;
