import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../../../components/Component";
import { useLazyBranchListQuery } from "../../../branch/branchApi";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, id }) => {
    const [branches, setBranches] = useState([]);

    const [getBranchApi] = useLazyBranchListQuery();

    const getData = async () => {
        const { data: branches } = await getBranchApi({ id, filters: { limit: 1000000 } });
        setBranches(branches?.docs || []);
    }

    useEffect(() => {
        if (modal) {
            getData();
        } else {
            setBranches([]);
        }
    }, [modal]);

    useEffect(() => {
        reset(formData)
    }, [formData]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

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
                    <h5 className="title">Edit Custom Management Fee</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Branch <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        isDisabled={true}
                                        value={formData.branch}
                                        options={branches?.map((insurance) => ({ label: insurance.branch_name, value: insurance.branch_id, }))}
                                        placeholder="Select Branch Name"
                                        {...register('branch', { required: "Branch name field is required" })}
                                        onChange={(val) => setFormData({ ...formData, branch: val })}
                                    />
                                    {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Management Fee <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            {...register('fee', { required: "fee field is required" })}
                                            value={formData.fee}
                                            placeholder="Enter Management Fee"
                                            onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                                            className="form-control"
                                        />
                                        <div className="input-group-append">
                                            <span className="input-group-text" id="basic-addon4">
                                                %
                                            </span>
                                        </div>
                                    </div>

                                    {errors.fee && <span className="text-danger fs-11px fw-italic">{errors.fee.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Fee Source <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.source}
                                        options={[
                                            { label: 'Basic Salary', value: 1 },
                                            { label: 'Wage', value: 2 },
                                            { label: 'Total Invoice', value: 3 },
                                        ]}
                                        placeholder="Select Fee Source"
                                        {...register('source', { required: "Fee Source field is required" })}
                                        onChange={(val) => setFormData({ ...formData, source: val })}
                                    />
                                    {errors.source && <span className="text-danger fs-11px fw-italic">{errors.source.message}</span>}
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
export default AddModal;
