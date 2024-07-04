import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";
import { useLazyCompanyMiscAdminQuery } from "@utils/miscHrmsApi";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
	const [companies, setCompanies] = useState([]);
	const [branches, setBranches] = useState([]);
	const [groups, setGroups] = useState([]);

	const [getCompanyApi] = useLazyCompanyMiscAdminQuery();

	const handleCompanyChange = (val) => {
		setGroups(val.extras);
		setFormData({ ...formData, company: val, group: '', branch: '' })
	}

	const handleGroupChange = (val) => {
		setBranches(val.extras);
		setFormData({ ...formData, group: val, branch: '' })
	}

	const handleBranchChange = (val) => {
		setFormData({ ...formData, branch: val });
	}

	const getData = async () => {
		try {
			const { data: companies } = await getCompanyApi();
			setCompanies(companies);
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
		reset(formData)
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
					<h5 className="subject">Create Survey</h5>
					<div className="mt-4">
						<Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Receiver <span className="text-danger">*</span></label>
									<RSelect
										options={[
											{ value: 'company', label: 'Company' },
											{ value: 'group', label: 'Group' },
											{ value: 'branch', label: 'Branch' },
										]}
										value={formData.receiver}
										placeholder="Select Receiver"
										{...register('receiver', { required: "Receiver field is required" })}
										onChange={(val) => setFormData({ ...formData, receiver: val })}
									/>
									{errors.receiver && <span className="text-danger fs-11px fw-italic">{errors.receiver.message}</span>}
								</div>
							</Col>
							<Col md="6">
								<div className="form-group">
									<label className="form-label">Company <span className="text-danger">*</span></label>
									<RSelect
										options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, extras: company.groups }))}
										value={formData.company}
										placeholder="Select Company"
										{...register('company', { required: "Company field is required" })}
										onChange={(val) => handleCompanyChange(val)}
									/>
									{errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
								</div>
							</Col>
							{['group', 'branch'].includes(formData.receiver.value) && (
								<Col md="12">
									<div className="form-group">
										<label className="form-label">Group <span className="text-danger">*</span></label>
										<RSelect
											placeholder="Select Group"
											isDisabled={groups.length == 0}
											options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id, extras: group.branches }))}
											{...register('group', { required: "Group field is required" })}
											value={formData.group}
											onChange={(val) => handleGroupChange(val)}
										/>
										{errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
									</div>
								</Col>
							)}
							{formData.receiver.value == 'branch' && (
								<Col md="12">
									<div className="form-group">
										<label className="form-label">Branch <span className="text-danger">*</span></label>
										<RSelect
											placeholder="Select Branch"
											isDisabled={branches.length == 0}
											options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
											{...register('branch', { required: "Branch field is required" })}
											value={formData.branch}
											onChange={(val) => handleBranchChange(val)}
										/>
										{errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
									</div>
								</Col>
							)}
							<Col md="12">
								<div className="form-group">
									<label className="form-label">Title <span className="text-danger">*</span></label>
									<input
										type="text"
										{...register('title', { required: "Title field is required" })}
										value={formData.title}
										placeholder="Enter Title"
										onChange={(e) => setFormData({ ...formData, title: e.target.value })}
										className="form-control"
									/>
									{errors.title && <span className="text-danger fs-11px fw-italic">{errors.title.message}</span>}
								</div>
							</Col>
							<Col size="12">
								<div className="form-group">
									<label className="form-label">Description <span className="text-danger">*</span></label>
									<textarea
										{...register('description', { required: "This field is required" })}
										value={formData.description}
										placeholder="Description"
										onChange={(e) => setFormData({ ...formData, description: e.target.value })}
										className="form-control-xl form-control no-resize" />
									{errors.description && <span className="text-danger fs-11px fw-italic">{errors.description.message}</span>}
								</div>
							</Col>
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
