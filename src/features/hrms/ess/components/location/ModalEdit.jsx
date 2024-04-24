import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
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
                    <h5 className="title">Edit Attendance Location</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Latitude <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('lat', {
                                            required: "Latitude field is required",
                                            pattern: {
                                                value: /^-?([1-8]?[0-9](\.[0-9]+)?|90(\.0+)?)$/,
                                                message: "Please enter a valid latitude format."
                                            },
                                            validate: (value) => {
                                                const latitude = parseFloat(value);
                                                if (isNaN(latitude)) {
                                                    return "Please enter a valid number for Latitude.";
                                                }
                                                if (latitude < -90 || latitude > 90) {
                                                    return "Latitude must be between -90 and 90 degrees.";
                                                }
                                                return true;
                                            }
                                        })}
                                        value={formData.lat}
                                        placeholder="Enter Latitude"
                                        onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.lat && <span className="text-danger fs-11px fw-italic">{errors.lat.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Longitude <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('lng', {
                                            required: "Longitude field is required",
                                            pattern: {
                                                value: /^-?([1-8]?[0-9](\.[0-9]+)?|90(\.0+)?)$/,
                                                message: "Please enter a valid longitude format."
                                            },
                                            validate: (value) => {
                                                const longitude = parseFloat(value);
                                                if (isNaN(longitude)) {
                                                    return "Please enter a valid number for Longitude.";
                                                }
                                                if (longitude < -90 || longitude > 90) {
                                                    return "Longitude must be between -90 and 90 degrees.";
                                                }
                                                return true;
                                            }
                                        })}
                                        value={formData.lng}
                                        placeholder="Enter Longitude"
                                        onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.lng && <span className="text-danger fs-11px fw-italic">{errors.lng.message}</span>}
                                </div>
                            </Col>
                            <Col size="12">
                                <div className="form-group">
                                    <label className="form-label">Distance <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <input
                                            type="number"
                                            {...register('distance',
                                                {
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
                                                }
                                            )}
                                            value={formData.distance}
                                            placeholder="Enter Distance"
                                            onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                                            className="form-control"
                                        />
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Metre
                                            </span>
                                        </div>
                                    </div>
                                    {errors.distance && <span className="text-danger fs-11px fw-italic">{errors.distance.message}</span>}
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
