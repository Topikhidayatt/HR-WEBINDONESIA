import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../../../components/Component";

const ModalAdd = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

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
                    <h5 className="title">Edit Job History</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('company', { required: "Company field is required" })}
                                        value={formData.company}
                                        placeholder="Enter Company Name"
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Position <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('position', { required: "Position  field is required" })}
                                        value={formData.position}
                                        placeholder="Enter Position Name"
                                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Start Date </label>
                                    <DatePicker
                                        placeholderText="Start Date"
                                        selected={formData.start}
                                        onChange={(val) => setFormData({ ...formData, start: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                    />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">End Date </label>
                                    <DatePicker
                                        placeholderText="End Date"
                                        selected={formData.end}
                                        onChange={(val) => setFormData({ ...formData, end: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                    />
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        rows={2}
                                        value={formData.description ?? ''}
                                        placeholder="Description"
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="form-control"
                                    />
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
export default ModalAdd;
