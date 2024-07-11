import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../../components/Component";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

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
                    <h5 className="title">Edit Study Information</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Last Study <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={[
                                            { label: 'SD', value: 'SD' },
                                            { label: 'SMP', value: 'SMP' },
                                            { label: 'SMA', value: 'SMA' },
                                            { label: 'D3', value: 'D3' },
                                            { label: 'S1', value: 'S1' },
                                            { label: 'S2', value: 'S2' },
                                            { label: 'S3', value: 'S3' },
                                        ]}
                                        value={formData.lastStudy || null}
                                        placeholder="Select Last Study"
                                        {...register('lastStudy', { required: "Last Study field is required" })}
                                        onChange={(val) => setFormData({ ...formData, lastStudy: val })}
                                    />
                                    {errors.lastStudy && <span className="text-danger fs-11px fw-italic">{errors.lastStudy.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">School Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('schoolName', { required: "School Name field is required" })}
                                        value={formData.schoolName}
                                        placeholder="Enter School Name"
                                        onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Faculty <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('faculty', { required: "Faculty field is required" })}
                                        value={formData.faculty}
                                        placeholder="Enter Faculty Name"
                                        onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.faculty && <span className="text-danger fs-11px fw-italic">{errors.faculty.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Last Graduation <sup className="text-danger fw-italic">*</sup></label>
                                    <DatePicker
                                        showYearPicker={true}
                                        placeholderText="Last Graduation Year"
                                        {...register('graduation', { required: "Last Graduation Year field is required" })}
                                        selected={formData.graduation}
                                        onChange={(val) => setFormData({ ...formData, graduation: val })}
                                        className="form-control date-picker"
                                        dateFormat="Y"
                                    />
                                    {errors.graduation && <span className="text-danger fs-11px fw-italic">{errors.graduation.message}</span>}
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
export default ModalEdit;
