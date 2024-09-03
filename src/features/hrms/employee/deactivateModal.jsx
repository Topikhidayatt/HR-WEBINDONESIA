import React, { useEffect, useState } from "react";

import download from "downloadjs";
import { useForm } from "react-hook-form";
import { Badge, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "@components/Component";

import { useLazyCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { RSelect } from "../../../components/Component";
import { useRequestTemplateMutation } from "../inbox/requests/requestApi";

const DeactiveModal = ({ modal, closeModal, formData, setFormData, isLoading: isLoadingData, onSubmit }) => {
	const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
	const [downloadTemplateDeactivateApi] = useRequestTemplateMutation();
	const [getCompanyApi] = useLazyCompanyMiscListQuery();
	const [companies, setCompanies] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	const getData = async () => {
		try {
			setIsLoading(true);
			const { data: companies } = await getCompanyApi();

			setTimeout(() => {
				setCompanies(companies);
				setIsLoading(false);
			}, 500);
		} catch (error) {
			console.error('Error getting companies');
		}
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

	const handleFileChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const fileType = file.type;
			const fileName = file.name.toLowerCase();
			const validSpreadsheetTypes = [
				'application/vnd.ms-excel', // .xls
				'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
				'application/vnd.oasis.opendocument.spreadsheet', // .ods
				'text/csv' // .csv
			];
			const validSpreadsheetExtensions = ['.xls', '.xlsx', '.ods', '.csv'];

			const isValidType = validSpreadsheetTypes.includes(fileType);
			const isValidExtension = validSpreadsheetExtensions.some(ext => fileName.endsWith(ext));

			if (isValidType || isValidExtension) {
				// Valid file type
				setFormData({ ...formData, file });
			}
		}
	};

	const handleDownloadTemplate = async () => {
		setIsLoadingTemplate(true);
		try {
			const { data } = await downloadTemplateDeactivateApi({ type: 'deactivate', company: formData.company?.value });

			download(data, 'deactivate-employee.xlsx');
		} catch (err) {
			console.log(err);
		} finally {
			setIsLoadingTemplate(false);
		}
	}

	return (
		<Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered">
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
					<h5 className="title">Mass Deactive Employee</h5>
					<div className="mt-4">
						{isLoading ? (
							<div className="text-center py-5">
								<Spinner color="dark" />
							</div>
						) : (
							<Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
								<Col md="12">
									<div className="form-group">
										<label className="form-label">Company <span className="text-danger">*</span></label>
										<RSelect
											placeholder="Select Company"
											options={companies.map((company) => ({ label: company.company_name, value: company.company_id }))}
											{...register('company', { required: "Company field is required" })}
											value={formData.company}
											onChange={(val) => setFormData({ ...formData, company: val })}
										/>
										{errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
									</div>
								</Col>
								{formData.company?.value != undefined && (
									<>
										<Col md="12">
											<div className="form-group">
												<label className="form-label">Title <sup className="text-danger fw-italic">*</sup></label>
												<input
													type="text"
													{...register('title', { required: "Title field is required" })}
													value={formData.title}
													placeholder="Enter title"
													onChange={(e) => setFormData({ ...formData, title: e.target.value })}
													className="form-control"
												/>
												{errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
											</div>
										</Col>
										<Col md="12">
											<div className="form-group">
												<div className="d-flex flex-row justify-content-between">
													<label className="form-label">File <sup className="text-danger fw-italic">*</sup></label>
													<div>
														{isLoadingTemplate ? (
															<Spinner size="sm" />
														) : (
															<Badge pill color="light" className="clickable" onClick={handleDownloadTemplate}>
																Download Template
															</Badge>
														)}
													</div>
												</div>
												<div className="form-control-wrap">
													<div className="form-file">
														<input
															type="file"
															accept=".xlsx,.xls"
															name="file"
															className="btn btn-outline-light w-100"
															required
															onChange={(e) => handleFileChange(e)}
														/>
													</div>
												</div>
											</div>
										</Col>
									</>
								)}
								<Col size="12">
									<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
										<li>
											<Button color="primary" size="md" type="submit" disabled={isLoadingData}>
												{isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
											</Button>
										</li>
										<li>
											<Button type="button" onClick={() => closeModal()} className="link link-light" >
												Cancel
											</Button>
										</li>
									</ul>
								</Col>
							</Form>
						)}
					</div>
				</div>
			</ModalBody>
		</Modal>
	);
};
export default DeactiveModal;
