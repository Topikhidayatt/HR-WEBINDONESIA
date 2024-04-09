import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";
import Dropzone from "react-dropzone";

import { Button, Row, Col, Icon } from "../../../../../components/Component";
import { isValidUrl } from "../../../../../utils/helpers";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

    useEffect(() => {
        reset(formData);
    }, [formData]);

    const { reset, register, handleSubmit, getValues, formState: { errors } } = useForm();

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
                    <h5 className="title">Edit Employee Information</h5>
                    <div className="mt-5">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Row className="justify-center text-center">
                                <Col size="4">
                                    <div className="form-group">
                                        <Dropzone multiple={false} accept={{ 'image/*': ['.jpeg', '.png'] }} onDrop={(acceptedFiles) => setFormData({ ...formData, image: acceptedFiles[0] })}>
                                            {({ getRootProps, getInputProps }) => (
                                                <section>
                                                    <div {...getRootProps()} className="dropzone upload-zone small bg-lighter my-2 dz-clickable">
                                                        <input {...getInputProps()} />
                                                        {formData.image == null ? (
                                                            <p className="text-center">Drag 'n' drop some files here, or click to select files</p>
                                                        ) : isValidUrl(formData.image) ? (
                                                            <div
                                                                key={formData.image.name}
                                                                className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                                                            >
                                                                <div className="">
                                                                    <img src={formData.image} alt="preview" />
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div
                                                                key={formData.image.name}
                                                                className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                                                            >
                                                                <div className="">
                                                                    <img src={URL.createObjectURL(formData.image)} alt="preview" />
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </section>
                                            )}
                                        </Dropzone>
                                    </div>
                                </Col>
                            </Row>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">NIP</label>
                                    <input
                                        type="text"
                                        disabled={true}
                                        value={formData.nip}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('name', { required: "Employee Name field is required" })}
                                        value={formData.name}
                                        placeholder="Enter Employee Name"
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                </div>
                            </Col>

                            <Col size="6">
                                <div className="form-group">
                                    <label className="form-label">Password <sup className="text-danger fs-11px fw-italic">* fill if you want to change</sup> </label>
                                    <input
                                        type="password"
                                        value={formData.password}
                                        {...register('password')}
                                        placeholder="password"
                                        className="form-control"
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                                {errors.password && <span className="text-danger fs-11px fw-italic">{errors.password.message}</span>}

                            </Col>
                            <Col size="6">
                                <div className="form-group">
                                    <label className="form-label">Confirmation Password {formData.password && <sup className="text-danger fs-11px fw-italic">*</sup>} </label>
                                    <input
                                        type="password"
                                        value={formData.cpassword}
                                        {...register("cpassword", {
                                            validate: (value) => value === formData.password || "Passwords do not match"
                                        })}
                                        placeholder="Confirmation Password"
                                        className="form-control"
                                        onChange={e => setFormData({ ...formData, cpassword: e.target.value })}
                                    />
                                    {errors.cpassword && <span className="text-danger fs-11px fw-italic">{errors.cpassword.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        placeholder="Enter Email"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="number"
                                        value={formData.phone}
                                        placeholder="Enter Phone Number"
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Address</label>
                                    <textarea
                                        rows={2}
                                        value={formData.address ?? ''}
                                        placeholder="Address"
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        className="form-control"
                                        style={{ minHeight: '80px' }}
                                    />
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Address KTP</label>
                                    <textarea
                                        rows={2}
                                        value={formData.addressKtp ?? ''}
                                        placeholder="Address KTP"
                                        onChange={(e) => setFormData({ ...formData, addressKtp: e.target.value })}
                                        className="form-control "
                                        style={{ minHeight: '80px' }}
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
        </Modal >
    );
};
export default ModalEdit;
