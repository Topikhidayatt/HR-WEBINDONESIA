import React, { useEffect } from "react";

import moment from 'moment';
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";


const AddTaxPiece = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, companies }) => {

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
                    <h5 className="title">Add Tax Piece</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company <span className="text-danger">*</span></label>
                                    <RSelect
                                        options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
                                        value={formData.company}
                                        {...register('company', { required: "Company field is required" })}
                                        onChange={(val) => setFormData({ ...formData, company: val })}
                                    />
                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Tax Piece Periode <span className="text-danger">*</span></label>
                                    <DatePicker
                                        selected={formData.periode}
                                        dateFormat="yyyy"
                                        {...register('periode', { required: "Tax Piece Periode Field Is Required" })}
                                        onChange={(date) => setFormData({ ...formData, periode: date })}
                                        showYearPicker
                                        autoComplete="off"
                                        maxDate={moment().toDate()}
                                        className="form-control date-picker"
                                        placeholderText='Select Tax Piece Periode'
                                    />
                                    {errors.periode && <span className="text-danger fs-11px fw-italic">{errors.periode.message}</span>}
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
                                                    generate: checked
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
export default AddTaxPiece;
