import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Col, Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Icon } from "@components/Component";

const EditTotalAssessment = ({ modal, closeModal, onSubmit, totalAssessment, isLoading }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    useEffect(() => {
        reset({ totalAssessment }); // Reset form with the updated totalAssessment
    }, [reset]);

    const onSubmitForm = (data) => {
        onSubmit(data.totalAssessment);
    };

    return (
        <Modal isOpen={modal} toggle={closeModal} className="modal-dialog-centered" size="sm">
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
                    <h5 className="title">Total Assessments</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmitForm)}>
                            <Col md={12}>
                                <div className="form-group">
                                    <label htmlFor="totalAssessment" className="form-label">Total Assessments <sup className="text-danger">*</sup></label>
                                    <input
                                        type="number"
                                        id="totalAssessment"
                                        className={`form-control`}
                                        {...register('totalAssessment', { required: "Total Assessment field is required", min: 1 })}
                                    />
                                    {errors.totalAssessment && <span className="text-danger fs-11px fw-italic">{errors.totalAssessment.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" disabled={isLoading} onClick={() => handleSubmit()}>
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

export default EditTotalAssessment;
