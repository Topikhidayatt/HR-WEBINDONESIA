import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../../../components/Component";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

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
                    <h5 className="title">Add Sub-Branch</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('name', { required: "Name field is required" })}
                                        value={formData.name}
                                        placeholder="Enter Name"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                </div>
                            </Col>
                            <Col sm="6">
                                <div className="form-group">
                                    <label className="form-label">Distance <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <input
                                            type="number"
                                            {...register('distance', {
                                                required: "Distance field is required",
                                                validate: (value) => {
                                                    const distance = parseInt(value);
                                                    if (isNaN(distance)) {
                                                        return "Please enter a valid number for Distance.";
                                                    }

                                                    if (distance < 1) {
                                                        return "Distance cannot be less than 0";
                                                    }

                                                    return true;
                                                }
                                            })}
                                            value={formData.distance}
                                            placeholder="Enter Distance Attendance"
                                            onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                                            className="form-control"
                                        />
                                        <div className="input-group-prepend">
                                            <span className="input-group-text fw-bold" id="basic-addon4">
                                                Meter
                                            </span>
                                        </div>
                                    </div>
                                    {errors.distance && <span className="text-danger fs-11px fw-italic">{errors.distance.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Latitude <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('latitude', { required: "Latitude field is required" })}
                                        value={formData.latitude}
                                        placeholder="Enter Latitude"
                                        onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.latitude && <span className="text-danger fs-11px fw-italic">{errors.latitude.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Longitude <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('longitude', { required: "Longitude field is required" })}
                                        value={formData.longitude}
                                        placeholder="Enter Longitude"
                                        onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.longitude && <span className="text-danger fs-11px fw-italic">{errors.longitude.message}</span>}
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
