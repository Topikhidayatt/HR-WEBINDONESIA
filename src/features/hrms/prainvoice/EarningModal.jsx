import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";

const EarningModal = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    useEffect(() => {
        reset({
            id: defaultValue?.id || null,
            earning: defaultValue?.earning || null,
        });
    }, [defaultValue, modal, reset]);

    const onSubmitForm = (data) => {
        onSubmit(data);
    };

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
                    <h5 className="title">{"Edit Earning"}</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label htmlFor="earning" className="form-label">Earning Name <span className="text-danger">*</span></label>
                                    <input
                                        type="text"
                                        id="earning"
                                        className="form-control"
                                        placeholder="Earning Name"
                                        {...register('earning', { required: "Rate Value field is required", min: 1, max: 100 })}
                                    />
                                    {errors.earning && <span className="text-danger fs-11px fw-italic">{errors.earning.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" type="submit" disabled={isLoading}>
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                        </Button>
                                    </li>
                                    <li>
                                        <Button type="button" onClick={() => closeModal()} className="link link-light" >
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

export default EarningModal;
