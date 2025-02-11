import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../../components/Component";
import { useLazyBankListEmployeeQuery } from "../../../../../utils/miscHrmsApi";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading }) => {

    const [banks, setBanks] = useState([]);

    const [getBankListsApi] = useLazyBankListEmployeeQuery();

    const getData = async () => {
        try {
            const { data } = await getBankListsApi();
            setBanks(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (modal) {
            getData();
        }
    }, [modal]);

    useEffect(() => {
        reset(formData);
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
                    <h5 className="title">Edit Payroll Information</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Basic Salary <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="number"
                                            {...register('basic', { required: "Basic Salary field is required" })}
                                            value={formData.basic}
                                            placeholder="Enter Basic Salary"
                                            onChange={(e) => setFormData({ ...formData, basic: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.basic && <span className="text-danger fs-11px fw-italic">{errors.basic.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">UMP <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            {...register('ump', { required: "UMP field is required" })}
                                            value={formData.ump}
                                            placeholder="Enter UMP"
                                            onChange={(e) => setFormData({ ...formData, ump: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.ump && <span className="text-danger fs-11px fw-italic">{errors.ump.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Bank Name <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={banks.map((bank) => ({ label: bank.bank_name, value: bank.bank_id }))}
                                        value={formData.bank}
                                        placeholder="Select Bank Name"
                                        {...register('bank', { required: "Bank Name field is required" })}
                                        onChange={(val) => setFormData({ ...formData, bank: val })}
                                    />
                                    {errors.bank && <span className="text-danger fs-11px fw-italic">{errors.bank.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Account Name <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('accountName', { required: "Account Name field is required" })}
                                        value={formData.accountName}
                                        placeholder="Enter Account Name"
                                        onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.accountName && <span className="text-danger fs-11px fw-italic">{errors.accountName.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Account Number <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('accountNumber', { required: "Account Number field is required" })}
                                        value={formData.accountNumber}
                                        placeholder="Enter Account Number"
                                        onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.accountNumber && <span className="text-danger fs-11px fw-italic">{errors.accountNumber.message}</span>}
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
export default ModalEdit;
