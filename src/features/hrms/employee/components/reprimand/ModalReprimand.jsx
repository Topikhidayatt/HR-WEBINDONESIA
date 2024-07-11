import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";

import { useLazyCompanyReprimandListQuery } from "../../../company/reprimand/companyReprimandApi";

const ModalAdd = ({ companyId, modal, closeModal, onSubmit, formData, setFormData, isLoading, }) => {
    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const [reprimands, setReprimands] = useState([]);

    const [companyReprimandApi] = useLazyCompanyReprimandListQuery();

    const getData = async () => {
        try {
            const { data } = await companyReprimandApi({ id: companyId });
            setReprimands(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getData();
    }, [modal]);

    useEffect(() => {
        reset(formData);
    }, [formData, modal, reset]);

    const handleFileChange = (event) => {
        const file = event.target.files[0];

        if (file) {
            const fileType = file.type;
            if (fileType.startsWith('image/') || fileType === 'application/pdf') {
                // Valid file type
                setFormData({ ...formData, file });
            }
        }
    };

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
                    <h5 className="title">{formData?.id != null ? 'Edit' : 'Add'} Employee Reprimand</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company Reprimand <span className="text-danger fw-italic">*</span></label>
                                    <RSelect
                                        options={reprimands.map((reprimand) => ({ label: reprimand.company_reprimand_name, value: reprimand.company_reprimand_id }))}
                                        placeholder="Select Company Reprimand"
                                        value={formData.companyReprimand}
                                        {...register('companyReprimand', { required: "Company Reprimand field is required" })}
                                        onChange={(val) => {
                                            setFormData({ ...formData, companyReprimand: val });
                                        }}
                                    />
                                    {errors.companyReprimand && <span className="text-danger fs-11px fw-italic">{errors.companyReprimand.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Date <span className="text-danger fw-italic">*</span></label>
                                    <DatePicker
                                        selected={formData?.date}
                                        className="form-control date-picker"
                                        placeholderText="Enter Date"
                                        dateFormat={'dd MMMM Y'}
                                        {...register('date', { required: "Date field is required" })}
                                        onChange={(date) => {
                                            setFormData({ ...formData, date });
                                        }}
                                    />
                                    {errors.date && <span className="text-danger fs-11px fw-italic">{errors.date.message}</span>}
                                </div>
                            </Col>
                            <Col size="12">
                                <div className="form-group">
                                    <label className="form-label">Document <span className="text-danger fw-italic">*</span></label>
                                    <div className="form-control-wrap">
                                        <div className="form-file">
                                            <input
                                                type="file"
                                                accept=".jpg, .jpeg, .png, .pdf"
                                                className="btn btn-outline-light form-control"
                                                id="customMultipleFiles"
                                                onChange={handleFileChange}
                                            />
                                        </div>
                                    </div>
                                    {errors.document && <span className="text-danger fs-11px fw-italic">{errors.document.message}</span>}
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Note</label>
                                    <textarea
                                        value={formData.note ?? ''}
                                        placeholder=""
                                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                                        className="form-control-xl form-control no-resize"
                                    />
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
export default ModalAdd;
