import React, { useEffect, useState } from "react";

import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Row, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect, RSelectAsync } from "@components/Component";

import { useLazyEmployeeListQuery } from "../employee/active/employeeApi";
import { useLazyAppraisalTemplateListQuery } from "../appraisalTemplate/appraisalTemplateApi";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
	const [appraisals, setAppraisals] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	const [getAppraisalTemplateApi] = useLazyAppraisalTemplateListQuery();
	const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery()

	const getData = async () => {
		const { data: appraisals } = await getAppraisalTemplateApi();
		setAppraisals(appraisals);
		setIsLoading(false);
	}

	const promiseOptions = (value, cb) => {
		getEmployeeByCompanyApi({
			company: formData.appraisal?.company,
			group: formData.appraisal?.group,
			position: formData.appraisal?.position,
			search: value,
		}).then(({ data }) => {
			cb(data.docs.map((employee) => ({ label: `(${employee.employee_nip}) ${employee.employee_name}`, value: employee.employee_id })))
		})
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
					<h5 className="title">Add Employee Appraisal</h5>
					{isLoading ? (
						<div className="text-center py-5"><Spinner color="dark" /></div>
					) : (
						<div className="mt-4">
							<Form className="" noValidate onSubmit={handleSubmit(onSubmit)}>
								<Row className="mt-4 mb-3">
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Appraisal Template <span className="text-danger">*</span></label>
											<RSelect
												options={appraisals?.map((item) => ({
													label: item.appraisal_name,
													value: item.appraisal_id,
													company: item.company_id,
													group: item.company_group_id,
													position: item.position_id
												}))}
												value={formData.appraisal}
												placeholder="Select Appraisal Template"
												{...register('appraisal', { required: "Appraisal Template field is required" })}
												onChange={(val) => setFormData({ ...formData, appraisal: val })}
											/>
											{errors.appraisal && <span className="text-danger fs-11px fw-italic">{errors.appraisal.message}</span>}
										</div>
									</Col>
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Employee <span className="text-danger">*</span></label>
											<div className="form-control-wrap">
												<RSelectAsync
													isDisabled={formData.appraisal == null}
													loadOptions={promiseOptions}
													placeholder="Search Employee"
													{...register('employee', { required: "Employee field is required" })}
													onChange={(val) => setFormData({ ...formData, employee: val })}
													value={formData.employee}
													noOptionsMessage={({ inputValue }) => {
														if (inputValue == '') {
															return 'Search Employee'
														} else {
															return 'No Employee Found\'s';
														}
													}}
												/>
											</div>
											{errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
										</div>
									</Col>
								</Row>
								<Row className="mb-3">
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Employee Status <span className="text-danger">*</span></label>
											<RSelect
												options={[
													{ label: 'PKWT', value: 1 },
													{ label: 'PKWTT', value: 2 },
													{ label: 'Mitra', value: 3 },
												]}
												placeholder="Select Employee Status"
												{...register('status', { required: "Employee Status field is required" })}
												value={formData.status}
												onChange={(val) => setFormData({ ...formData, status: val })}
											/>
											{errors.status && <span className="text-danger fs-11px fw-italic">{errors.status.message}</span>}
										</div>
									</Col>
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Assessment Purpose <span className="text-danger">*</span></label>
											<RSelect
												options={[
													{ label: 'Jabatan', value: 'Jabatan' },
													{ label: 'Golongan', value: 'Golongan' },
													{ label: 'Kualifikasi Umum', value: 'Kualifikasi Umum' },
													{ label: 'Kualifikasi Khusus', value: 'Kualifikasi Khusus' },
												]}
												value={formData.purpose}
												placeholder="Select Purpose"
												{...register('purpose', { required: "Appraisal Purpose field is required" })}
												onChange={(val) => setFormData({ ...formData, purpose: val })}
											/>
											{errors.purpose && <span className="text-danger fs-11px fw-italic">{errors.purpose.message}</span>}
										</div>
									</Col>
								</Row>
								<Row className="mb-3">
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Appraisal Start <span className="text-danger">*</span></label>
											<DatePicker
												selected={formData.startDate}
												{...register('startDate', { required: "Appraisal Start field is required" })}
												className="form-control date-picker"
												placeholderText="Enter Appraisal Start"
												onChange={(val) => setFormData({ ...formData, startDate: val })}
												dateFormat={"dd MMMM Y"}
												maxDate={formData?.endDate ?? new Date()}
												showMonthDropdown
												showYearDropdown
												scrollableYearDropdown
												dropdownMode="select"
											/>
											{errors.startDate && <span className="text-danger fs-11px fw-italic">{errors.startDate.message}</span>}
										</div>
									</Col>
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Appraisal End <span className="text-danger">*</span></label>
											<DatePicker
												selected={formData.endDate}
												{...register('endDate', { required: "Appraisal End field is required" })}
												className="form-control date-picker"
												placeholderText="Enter Appraisal End"
												onChange={(val) => setFormData({ ...formData, endDate: val })}
												dateFormat={"dd MMMM Y"}
												minDate={formData?.startDate ?? new Date()}
												showMonthDropdown
												showYearDropdown
												scrollableYearDropdown
												dropdownMode="select"
											/>
											{errors.endDate && <span className="text-danger fs-11px fw-italic">{errors.endDate.message}</span>}
										</div>
									</Col>
								</Row>
								<Row className="mb-3">
									<Col md="6">
										<div className="form-group">
											<label className="form-label">Start Contract <span className="text-danger">*</span></label>
											<DatePicker
												selected={formData.startContractDate}
												{...register('startContractDate', { required: "Start Contract field is required" })}
												className="form-control date-picker"
												placeholderText="Enter Start Contract"
												onChange={(val) => setFormData({ ...formData, startContractDate: val })}
												dateFormat={"dd MMMM Y"}
												maxDate={formData?.endContractDate ?? new Date()}
												showMonthDropdown
												showYearDropdown
												scrollableYearDropdown
												dropdownMode="select"
											/>
											{errors.startContractDate && <span className="text-danger fs-11px fw-italic">{errors.startContractDate.message}</span>}
										</div>
									</Col>
									<Col md="6">
										<div className="form-group">
											<label className="form-label">End Contract <span className="text-danger">*</span></label>
											<DatePicker
												selected={formData.endContractDate}
												{...register('endContractDate', { required: "End Contract field is required" })}
												className="form-control date-picker"
												placeholderText="Enter End Contract"
												onChange={(val) => setFormData({ ...formData, endContractDate: val })}
												dateFormat={"dd MMMM Y"}
												minDate={formData?.startContractDate ?? new Date()}
												showMonthDropdown
												showYearDropdown
												scrollableYearDropdown
												dropdownMode="select"
											/>
											{errors.endContractDate && <span className="text-danger fs-11px fw-italic">{errors.endContractDate.message}</span>}
										</div>
									</Col>
								</Row>
								<Col size="12">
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
								</Col>
							</Form>
						</div>
					)}
				</div>
			</ModalBody>
		</Modal>
	);
};
export default AddModal;
