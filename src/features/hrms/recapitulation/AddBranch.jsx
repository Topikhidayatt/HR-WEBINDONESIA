import React, { useEffect } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";


const AddBranch = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, branches }) => {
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
                    <h5 className="title">Add Recapitulation Branch</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Branch <span className="text-danger">*</span></label>
                                    <RSelect
                                        isMulti
                                        options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                                        value={formData.branches}
                                        {...register('branches', { required: "Branch field is required" })}
                                        onChange={(val) => setFormData({ ...formData, branches: val })}
                                    />
                                    {errors.branches && <span className="text-danger fs-11px fw-italic">{errors.branches.message}</span>}
                                </div>
                            </Col>
                            <Col size="12">
                                <div className="preview-block">
                                    <div className="custom-control custom-checkbox">
                                        <input
                                            type="checkbox"
                                            onChange={({ target: { checked } }) =>
                                                setFormData({
                                                    ...formData,
                                                    generate: checked,
                                                    approve: formData.approve && checked
                                                })
                                            }
                                            className="custom-control-input"
                                            id="generate"
                                        />
                                        <label className="custom-control-label" htmlFor="generate">
                                            Auto Generate
                                        </label>
                                    </div>
                                </div>
                            </Col>
                            <Col size="12">
                                <div className="preview-block">
                                    <div className="custom-control custom-checkbox">
                                        <input
                                            type="checkbox"
                                            disabled={!formData.generate}
                                            checked={formData.approve}
                                            onChange={(event) => setFormData({ ...formData, approve: event.target.checked })}
                                            className="custom-control-input"
                                            id="approve"
                                        />
                                        <label className="custom-control-label" htmlFor="approve">
                                            Auto Approve
                                        </label>
                                    </div>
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
export default AddBranch;
