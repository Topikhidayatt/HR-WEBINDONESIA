import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";

const ChangePasswordModal = ({ modal, closeModal, onSubmit, isLoading, defaultValue }) => {
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

    useEffect(() => {
        reset({
            password: null,
            confirmPassword: null,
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
                    <h5 className="title">Change Password</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label htmlFor="password" className="form-label"> Password <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        className="form-control"
                                        placeholder="New Password"
                                        {...register('password', {
                                            required: "Password is required",
                                            minLength: {
                                                value: 8,
                                                message: "Password must be at least 8 characters long",
                                            },
                                        })}
                                    />
                                    {errors.password && (
                                        <span className="text-danger fs-11px fw-italic">
                                            {errors.password.message}
                                        </span>
                                    )}
                                </div>
                            </Col>

                            <Col md="12">
                                <div className="form-group">
                                    <label htmlFor="confirmPassword" className="form-label"> Confirmation Password <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        className="form-control"
                                        placeholder="New Password Confirmation"
                                        {...register('confirmPassword', {
                                            required: "Password confirmation is required",
                                            validate: (value) =>
                                                value === watch('password') || "Passwords do not match",
                                        })}
                                    />
                                    {errors.confirmPassword && (
                                        <span className="text-danger fs-11px fw-italic">
                                            {errors.confirmPassword.message}
                                        </span>
                                    )}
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

export default ChangePasswordModal;
