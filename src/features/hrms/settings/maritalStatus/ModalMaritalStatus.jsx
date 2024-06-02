import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";

const ModalMaritalStatus = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    useEffect(() => {
        reset({
            statusId: defaultValue?.statusId || null,
            name: defaultValue?.name || null,
            ptkp: defaultValue?.ptkp || null,
        });
    }, [defaultValue, modal, reset]);

    const onSubmitForm = (data) => {
        onSubmit(data);
    };

    const isEditMode = defaultValue?.statusId !== undefined;

    console.log(defaultValue);

    return (
        <Modal isOpen={modal} toggle={closeModal} className="modal-dialog-centered" size="md">
            <ModalBody>
                <a
                    href="#cancel"
                    onClick={(ev) => {
                        ev.preventDefault();
                        closeModal();
                    }}
                    className="close"
                >
                    <Icon name="cross-sm" />
                </a>
                <div className="p-2">
                    <h5 className="title">{isEditMode ? "Edit Marital Status" : "Create Marital Status"}</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">Name <span className="text-danger">*</span></label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="form-control"
                                        placeholder="Name"
                                        {...register('name', { required: "Name field is required" })}
                                    />
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label htmlFor="ptkp" className="form-label">PTKP <span className="text-danger">*</span></label>
                                    <input
                                        type="number"
                                        id="ptkp"
                                        className="form-control"
                                        placeholder="PTKP"
                                        {...register('ptkp', { required: "Rate Value field is required", min: 1 })}
                                    />
                                    {errors.ptkp && <span className="text-danger fs-11px fw-italic">{errors.ptkp.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" type="submit" disabled={isLoading}>
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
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

export default ModalMaritalStatus;
