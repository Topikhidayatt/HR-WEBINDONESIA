import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RCreatableSelect, RSelect } from "../../../../../components/Component";
import { useLazyLeaveMasterListQuery } from "./companyLeaveApi";
import _ from 'lodash';

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {
    const [leaveMasters, setLeaveMasters] = useState([]);

    const [getLeaveMasterApi] = useLazyLeaveMasterListQuery();

    const getData = async () => {
        const { data: groups } = await getLeaveMasterApi();
        setLeaveMasters(groups);
    }

    useEffect(() => {
        if (modal) {
            getData();
        } else {
            setLeaveMasters([]);
        }
    }, [modal]);

    useEffect(() => {
        reset(formData)
    }, [formData]);

    const handleCreateMaster = (value) => {
        const uniqueId = _.uniqueId('NEW');
        let newMasters = { leave_master_name: value, leave_master_id: uniqueId };
        setLeaveMasters([...leaveMasters, newMasters]);
        setValue('master', [...(getValues('master') ?? []), { label: value, value: uniqueId }]);
        setFormData({ ...formData, master: { label: value, value: uniqueId } });
    }

    const { reset, register, handleSubmit, formState: { errors }, setValue, getValues } = useForm();

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="sm">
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
                    <h5 className="title">Add Company Leave</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Leave Name <sup className="text-danger fw-italic">*</sup></label>
                                    <RCreatableSelect
                                        onCreateOption={handleCreateMaster}
                                        options={leaveMasters?.map((master) => ({ label: master.leave_master_name, value: master.leave_master_id }))}
                                        value={formData.master}
                                        placeholder="Select Leave"
                                        {...register('master', { required: "Leave Name field is required" })}
                                        onChange={(val) => setFormData({ ...formData, master: val })}
                                    />
                                    {errors.master && <span className="text-danger fs-11px fw-italic">{errors.master.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Leave Days <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="number"
                                        {...register('days', { required: "Leave Days field is required" })}
                                        value={formData.days}
                                        placeholder="Enter Leave Days"
                                        onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.days && <span className="text-danger fs-11px fw-italic">{errors.days.message}</span>}
                                </div>
                            </Col>
                            <Col sm="12" md="12">
                                <div className="preview-block">
                                    <div className="custom-control custom-checkbox">
                                        <input type="checkbox"
                                            onChange={(event) => setFormData({ ...formData, annualy: event.target.checked })}
                                            className="custom-control-input"
                                            checked={formData.annualy}
                                            id="annualy"
                                        />
                                        <label className="custom-control-label" htmlFor="annualy">
                                            Reduce annualy leave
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
export default AddModal;
