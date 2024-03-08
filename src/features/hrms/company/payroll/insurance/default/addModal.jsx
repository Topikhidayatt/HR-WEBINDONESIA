import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
    useEffect(() => {
        reset(formData)
    }, [formData]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="md">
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
                    <h5 className="title">Add Allowance</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Insurance Type <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.bpjsId}
                                        options={[
                                            { label: 'BPJS Ketenagakerjaan', value: 1 },
                                            { label: 'BPJS Kesehatan', value: 2 },
                                            { label: 'BPJS Pensiun', value: 3 },
                                        ]}
                                        placeholder="Select Insurance Type"
                                        {...register('bpjsId', { required: "Insurance Type field is required" })}
                                        onChange={(val) => setFormData({ ...formData, bpjsId: val })}
                                    />
                                    {errors.bpjsId && <span className="text-danger fs-11px fw-italic">{errors.bpjsId.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Type <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.type}
                                        options={[
                                            { label: 'Fix Price', value: 0 },
                                            { label: 'Percent (Basic Salary)', value: 1 },
                                            { label: 'Percent (Wage)', value: 2 },
                                            { label: 'Percent (UMP)', value: 3 },
                                        ]}
                                        placeholder="Select Type"
                                        {...register('type', { required: "Type field is required" })}
                                        onChange={(val) => setFormData({ ...formData, type: val })}
                                    />
                                    {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Employee Deduction <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('employee', { required: "Employee Deduction field is required" })}
                                        value={formData.employee}
                                        placeholder="Enter Employee Deduction"
                                        onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company Expenses <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('company', { required: "Company Expenses field is required" })}
                                        value={formData.company}
                                        placeholder="Enter Company Expenses"
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                </div>
                            </Col>
                            <Col size="12">
                                <div className="form-group">
                                    <label className="form-label">Description <sup className="text-danger fw-italic">*</sup></label>
                                    <textarea
                                        {...register('description', { required: "This field is required" })}
                                        value={formData.description}
                                        placeholder="Your description"
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="form-control-xl form-control no-resize" />
                                    {errors.description && <span className="invalid">{errors.description.message}</span>}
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
