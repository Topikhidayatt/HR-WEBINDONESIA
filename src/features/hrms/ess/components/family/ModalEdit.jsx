import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "../../../../../components/Component";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

    useEffect(() => {
        reset(formData);
    }, [formData]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="xl">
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
                    <h5 className="title">Edit Family Information</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Father Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('father', { required: "Father Name field is required" })}
                                        value={formData.father}
                                        placeholder="Enter Father Name"
                                        onChange={(e) => setFormData({ ...formData, father: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.father && <span className="text-danger fs-11px fw-italic">{errors.father.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Mother Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('mother', { required: "Mother Name field is required" })}
                                        value={formData.mother}
                                        placeholder="Enter Mother Name"
                                        onChange={(e) => setFormData({ ...formData, mother: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.mother && <span className="text-danger fs-11px fw-italic">{errors.mother.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Wife Name </label>
                                    <input
                                        type="text"
                                        value={formData.wife}
                                        placeholder="Enter Wife Name"
                                        onChange={(e) => setFormData({ ...formData, wife: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Wife NIK</label>
                                    <input
                                        type="number"
                                        value={formData.nikWife}
                                        placeholder="Enter Wife NIK"
                                        onChange={(e) => setFormData({ ...formData, nikWife: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">1st Child Name </label>
                                    <input
                                        type="text"
                                        value={formData.nameChild1}
                                        placeholder="Enter 1st Child Name"
                                        onChange={(e) => setFormData({ ...formData, nameChild1: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">1st Child NIK</label>
                                    <input
                                        type="number"
                                        value={formData.nikChild1}
                                        placeholder="Enter 1st Child NIK"
                                        onChange={(e) => setFormData({ ...formData, nikChild1: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">1st Child Birthdate</label>
                                    <DatePicker
                                        placeholderText="1st Child Birthdate"
                                        selected={formData.birthDateChild1}
                                        onChange={(val) => setFormData({ ...formData, birthDateChild1: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">2nd Child Name </label>
                                    <input
                                        type="text"
                                        value={formData.nameChild2}
                                        placeholder="Enter 2nd Child Name"
                                        onChange={(e) => setFormData({ ...formData, nameChild2: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">2nd Child NIK</label>
                                    <input
                                        type="number"
                                        value={formData.nikChild2}
                                        placeholder="Enter 2nd Child NIK"
                                        onChange={(e) => setFormData({ ...formData, nikChild2: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">2nd Child Birthdate</label>
                                    <DatePicker
                                        placeholderText="2nd Child Birthdate"
                                        selected={formData.birthDateChild2}
                                        onChange={(val) => setFormData({ ...formData, birthDateChild2: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">3rd Child Name </label>
                                    <input
                                        type="text"
                                        value={formData.nameChild3}
                                        placeholder="Enter 3rd Child Name"
                                        onChange={(e) => setFormData({ ...formData, nameChild3: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">3rd Child NIK</label>
                                    <input
                                        type="number"
                                        value={formData.nikChild3}
                                        placeholder="Enter 3rd Child NIK"
                                        onChange={(e) => setFormData({ ...formData, nikChild3: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">3rd Child Birthdate</label>
                                    <DatePicker
                                        placeholderText="3rd Child Birthdate"
                                        selected={formData.birthDateChild3}
                                        onChange={(val) => setFormData({ ...formData, birthDateChild3: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">4th Child Name </label>
                                    <input
                                        type="text"
                                        value={formData.nameChild4}
                                        placeholder="Enter 4th Child Name"
                                        onChange={(e) => setFormData({ ...formData, nameChild4: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">4th Child NIK</label>
                                    <input
                                        type="number"
                                        value={formData.nikChild4}
                                        placeholder="Enter 4th Child NIK"
                                        onChange={(e) => setFormData({ ...formData, nikChild4: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">4th Child Birthdate</label>
                                    <DatePicker
                                        placeholderText="4th Child Birthdate"
                                        selected={formData.birthDateChild4}
                                        onChange={(val) => setFormData({ ...formData, birthDateChild4: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
                                    />
                                </div>
                            </Col>

                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">5th Child Name </label>
                                    <input
                                        type="text"
                                        value={formData.nameChild5}
                                        placeholder="Enter 5th Child Name"
                                        onChange={(e) => setFormData({ ...formData, nameChild5: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">5th Child NIK</label>
                                    <input
                                        type="number"
                                        value={formData.nikChild5}
                                        placeholder="Enter 5th Child NIK"
                                        onChange={(e) => setFormData({ ...formData, nikChild5: e.target.value })}
                                        className="form-control"
                                    />
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">5th Child Birthdate</label>
                                    <DatePicker
                                        placeholderText="5th Child Birthdate"
                                        selected={formData.birthDateChild5}
                                        onChange={(val) => setFormData({ ...formData, birthDateChild5: val })}
                                        className="form-control date-picker"
                                        dateFormat="dd MMMM Y"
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
