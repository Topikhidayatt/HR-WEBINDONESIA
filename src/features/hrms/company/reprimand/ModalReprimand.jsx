import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "@components/Component";


const ModalReprimand = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        reset({
            id: defaultValue?.id || null,
            name: defaultValue?.name || null,
        });
    }, [defaultValue, modal, reset]);

    const isEditMode = defaultValue?.id !== undefined;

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
                    <h5 className="title">{isEditMode ? 'Edit' : 'Add'} Company Reprimand</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Reprimand Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        placeholder="Enter Reprimand Name"
                                        {...register('name', { required: "Reprimand Name field is required" })}
                                        className="form-control"
                                    />
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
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
export default ModalReprimand;
