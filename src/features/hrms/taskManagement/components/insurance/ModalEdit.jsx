import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyEmployeeViewInsurancesQuery } from "../../active/employeeApi";
import { Button, Col, Icon, RSelect } from "../../../../../components/Component";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, employee }) => {
	const [insurances, setInsurances] = useState([]);

	const [getEmployeeInsurancesApi] = useLazyEmployeeViewInsurancesQuery();

	const getData = async () => {
		try {
			const { data } = await getEmployeeInsurancesApi(employee.employee_id);
			setInsurances(data);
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
					<h5 className="title">Edit Insurances Information</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
							{insurances.map((item) => (
								<>
									<Col md="6">
										<input
											key={item.insurance_id}
											type="hidden"
											value={item.insurance_id}
											name="insurances[]"
											{...register(`insurances.${item.insurance_id}`)}
										/>
										<div className="form-group">
											<label className="form-label">{item.insurance_name} <sup className="text-danger fw-italic">*</sup></label>
											<input
												type="number"
												{...register(`no-${item.insurance_id}`, { required: `${item.insurance_name} field is required` })}
												value={formData[`no-${item.insurance_id}`]}
												placeholder={`Enter No. ${item.insurance_name}`}
												onChange={(e) => setFormData({ ...formData, [`no-${item.insurance_id}`]: e.target.value })}
												className="form-control"
											/>
											{errors[`no-${item.insurance_id}`] && <span className="text-danger fs-11px fw-italic">{errors[`no-${item.insurance_id}`].message}</span>}
										</div>
									</Col>
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Status <sup className="text-danger fw-italic">*</sup></label>
											<RSelect
												options={[
													{ label: 'Active', value: 1 },
													{ label: 'Non-Active', value: 0 },
												]}
												value={formData[`status-${item.insurance_id}`]}
												placeholder={`Select Status ${item.insurance_name}`}
												{...register(`status-${item.insurance_id}`, { required: `Status ${item.insurance_name} Field is required` })}
												onChange={(val) => setFormData({ ...formData, [`status-${item.insurance_id}`]: val })}
											/>
											{errors[`status-${item.insurance_id}`] && <span className="text-danger fs-11px fw-italic">{errors[`status-${item.insurance_id}`].message}</span>}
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
