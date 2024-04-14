import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyShiftListQuery } from "./shift/shiftApi";
import { Button, Col, Icon, RSelect } from "../../../components/Component";
import moment from "moment";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
	const [shifts, setShifts] = useState([]);

	const [getShiftListApi] = useLazyShiftListQuery()

	const getData = async () => {
		const { data } = await getShiftListApi();

		setShifts(data);
	}

	useEffect(() => {
		if (modal) {
			getData();
		}
	}, [modal]);

	useEffect(() => {
		reset(formData)
	}, [formData]);

	const { reset, register, handleSubmit, formState: { errors } } = useForm();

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
					<h5 className="title">Update Schedule</h5>
					<div className="mt-4">
						<Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
							<Col md="12">
								<div className="form-group">
									<label className="form-label">Schedule Period</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control form-control" disabled value={formData.date} />
									</div>
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Name</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control form-control" disabled value={formData?.name} />
									</div>
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Position</label>
									<div className="form-control-wrap">
										<input type="text" className="form-control form-control" disabled value={formData?.position} />
									</div>
									{errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Schedule <sup className="text-danger fw-italic">*</sup></label>
									<div className="form-control-wrap">
										<RSelect
											options={[
												{ value: 2, label: 'Default Company' },
												{ value: 0, label: 'Day Off' },
												{ value: 1, label: 'Shift' },
											]}
											{...register('workday', { required: "Schedule field is required" })}
											value={formData.workday}
											onChange={(val) => {
												let forSet = { ...formData, workday: val };
												if ([2, 0].includes(val.value)) {
													forSet.shift = null;
												}
												setFormData(forSet);
											}}
										/>
									</div>
									{errors.schedule && <span className="text-danger fs-11px fw-italic">{errors.schedule.message}</span>}
								</div>
							</Col>
							{formData.workday?.value == 1 && (
								<Col md="6">
									<div className="form-group">
										<label className="form-label">Shift <sup className="text-danger fw-italic">*</sup></label>
										<div className="form-control-wrap">
											<RSelect
												placeholder="Select Schedule Shift"
												{...register('shift', { required: "Schedule Shift field is required" })}
												options={shifts.map((shift) => ({ label: `${shift.shift_name} (${moment(shift.shift_start, 'HH:mm:ss').format('HH:mm A')} - ${moment(shift.shift_end, 'HH:mm:ss').format('HH:mm A')})`, value: shift.shift_id }))}
												value={formData.shift}
												onChange={(val) => {
													setFormData({ ...formData, shift: val })
												}}
											/>
										</div>
										{errors.shift && <span className="text-danger fs-11px fw-italic">{errors.shift.message}</span>}
									</div>
								</Col>
							)}
							<Col size="12">
								<div className="justify-between">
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
								</div>
							</Col>
						</Form>
					</div>
				</div>
			</ModalBody>
		</Modal>
	);
};
export default ModalEdit;
