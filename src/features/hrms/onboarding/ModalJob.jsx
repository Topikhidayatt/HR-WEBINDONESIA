import React, { useEffect } from "react";

import moment from "moment";
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "@components/Component";

const ModalJob = ({ modal, closeModal, onSubmit, defaultValue, isLoading }) => {
    const { reset, register, handleSubmit, getValues, formState: { errors } } = useForm();

    useEffect(() => {
        reset({
            id: defaultValue?.onboarding_job_id || null,
            company: defaultValue?.onboarding_job_company || null,
            position: defaultValue?.onboarding_job_position || null,
            start: defaultValue?.onboarding_job_start ? moment(defaultValue.onboarding_job_start, 'YYYY-MM-DD').toDate() : null,
            end: defaultValue?.onboarding_job_end ? moment(defaultValue.onboarding_job_end, 'YYYY-MM-DD').toDate() : null,
            description: defaultValue?.onboarding_job_description || null,
        });
    }, [modal]);

    const isEditMode = defaultValue?.onboarding_job_id !== undefined;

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
                    <h5 className="title">{isEditMode ? 'Edit' : 'Add'} Job History</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company <span className="text-danger fw-italic">*</span></label>
                                    <input
                                        type="text"
                                        {...register('company', { required: "Company field is required" })}
                                        placeholder="Enter Company Name"
                                        className="form-control"
                                    />
                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Position <span className="text-danger fw-italic">*</span></label>
                                    <input
                                        type="text"
                                        {...register('position', { required: "Position field is required" })}
                                        placeholder="Enter Position Name"
                                        className="form-control"
                                    />
                                    {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Start Date <span className="text-danger">*</span></label>
                                    <DatePicker
                                        placeholderText="Start Date"
                                        {...register('start', { required: "Start Date field is required" })}
                                        selected={getValues('start')}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                        onChange={(val) => reset({ ...getValues(), start: val })}
                                    />
                                    {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">End Date <span className="text-danger">*</span></label>
                                    <DatePicker
                                        placeholderText="End Date"
                                        {...register('end', { required: "End Date field is required" })}
                                        selected={getValues('end')}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                        onChange={(val) => reset({ ...getValues(), end: val })}
                                    />
                                    {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Description</label>
                                    <textarea
                                        rows={2}
                                        {...register('description')}
                                        placeholder="Description"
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
export default ModalJob;
