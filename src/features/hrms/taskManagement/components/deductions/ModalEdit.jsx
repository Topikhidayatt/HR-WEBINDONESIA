import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../../../components/Component";
import { useLazyEmployeeViewDeductionsQuery } from "../../active/employeeApi";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, employee }) => {
	const [deductions, setDeductions] = useState([]);

	const [getEmployeeDeductionsApi] = useLazyEmployeeViewDeductionsQuery();

	const getData = async () => {
		try {
			const { data } = await getEmployeeDeductionsApi(employee.employee_id);
			setDeductions(data);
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
					<h5 className="title">Edit Deductions Information</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
							{deductions.map((item) => (
								<>
									<Col md="12">
										<input
											key={item.deduction_id}
											type="hidden"
											value={item.deduction_id}
											name="deductions[]"
											{...register(`deductions.${item.deduction_id}`)}
										/>
										<div className="form-group">
											<label className="form-label">{item.deduction_name} <sup className="text-danger fw-italic">*</sup></label>
											<div className="input-group">
												<div className="input-group-prepend">
													<span className="input-group-text" id="basic-addon4">
														Rp.
													</span>
												</div>
												<input
													type="number"
													{...register(`value-${item.deduction_id}`, { required: `${item.deduction_name} field is required` })}
													value={formData[`value-${item.deduction_id}`]}
													placeholder={`Enter ${item.deduction_name} value`}
													onChange={(e) => setFormData({ ...formData, [`value-${item.deduction_id}`]: e.target.value })}
													className="form-control"
												/>
											</div>
											{errors[`value-${item.deduction_id}`] && <span className="text-danger fs-11px fw-italic">{errors[`value-${item.deduction_id}`].message}</span>}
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
