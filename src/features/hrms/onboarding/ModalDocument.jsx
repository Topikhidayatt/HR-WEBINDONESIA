import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "@components/Component";

const ModalDocument = ({ modal, closeModal, onSubmit, isLoading }) => {

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    useEffect(() => {
        reset({
            name: null,
            document: null,
        });
    }, [modal])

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
                    <h5 className="title">Add Document</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Name <span className="text-danger fw-italic">*</span></label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="text"
                                            {...register('name', { required: "Document Name field is required" })}
                                            placeholder="Enter Document Name"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Document <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <div className="form-file">
                                            <input
                                                type="file"
                                                accept=".jpg, .jpeg, .png, .pdf"
                                                className="btn btn-outline-light"
                                                id="customMultipleFiles"
                                                {...register('document', { required: "Document field is required" })}
                                            />
                                        </div>
                                    </div>
                                    {errors.document && <span className="text-danger fs-11px fw-italic">{errors.document.message}</span>}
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
export default ModalDocument;
