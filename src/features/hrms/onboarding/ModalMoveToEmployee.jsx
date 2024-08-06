import React, { useEffect } from "react";

import _ from 'lodash';
import moment from "moment";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon } from "@components/Component";

const ModalMoveToEmployee = ({ modal, closeModal, isLoading, onSubmit }) => {

    useEffect(() => {
        reset({
            basic: null,
            ump: null,
            joinDate: new Date(),
            startDate: new Date(),
            endDate: new Date(),
        });
    }, [modal]);

    const { reset, register, handleSubmit, getValues, formState: { errors } } = useForm();

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="lg">
            <ModalBody>
                <a
                    href="#cancel"
                    onClick={(ev) => {
                        ev.preventDefault();
                        closeModal()
                    }}
                    className="close"
                >
                    <Icon name="cross-sm"></Icon>
                </a>
                <div className="p-2">
                    <h5 className="title">Move To Employee</h5>
                    <div className="mt-4">
                        <Form className="row gy-2" noValidate onSubmit={handleSubmit(onSubmit)}>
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
                                            placeholder="Enter Basic Salary"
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
                                            placeholder="Enter UMP"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.ump && <span className="text-danger fs-11px fw-italic">{errors.ump.message}</span>}
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">Join Date <sup className="text-danger">*</sup></label>
                                    <DatePicker
                                        selected={getValues('joinDate')}
                                        {...register('joinDate', { required: "Join Date field is required" })}
                                        className="form-control date-picker"
                                        placeholderText="Enter Join date"
                                        onChange={(val) => reset({ ...getValues(), joinDate: val })}
                                        dateFormat={"dd MMMM Y"}
                                        maxDate={moment().add(5, 'year').toDate()}
                                        minDate={moment().subtract(56, 'year').toDate()}
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dropdownMode="select"
                                    />
                                    {errors.joinDate && <span className="text-danger fs-11px fw-italic">{errors.joinDate.message}</span>}
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">Start Contract <sup className="text-danger">*</sup></label>
                                    <DatePicker
                                        selected={getValues('startDate')}
                                        {...register('startDate', { required: "Start Contract field is required" })}
                                        className="form-control date-picker"
                                        placeholderText="Enter Start Contract"
                                        onChange={(val) => reset({ ...getValues(), startDate: val })}
                                        dateFormat={"dd MMMM Y"}
                                        maxDate={moment().add(5, 'year').toDate()}
                                        minDate={moment().subtract(56, 'year').toDate()}
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dropdownMode="select"
                                    />
                                    {errors.startDate && <span className="text-danger fs-11px fw-italic">{errors.startDate.message}</span>}
                                </div>
                            </Col>
                            <Col md="4">
                                <div className="form-group">
                                    <label className="form-label">End Contract <sup className="text-danger">*</sup></label>
                                    <DatePicker
                                        selected={getValues('endDate')}
                                        {...register('endDate', { required: "End Contract field is required" })}
                                        className="form-control date-picker"
                                        placeholderText="Enter End Contract"
                                        onChange={(val) => reset({ ...getValues(), endDate: val })}
                                        dateFormat={"dd MMMM Y"}
                                        maxDate={moment().add(5, 'year').toDate()}
                                        minDate={moment().subtract(56, 'year').toDate()}
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dropdownMode="select"
                                    />
                                    {errors.endDate && <span className="text-danger fs-11px fw-italic">{errors.endDate.message}</span>}
                                </div>
                            </Col>

                            <Col size="12" className="mt-4">
                                <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                    <li>
                                        <Button color="primary" size="md" type="submit" disabled={isLoading}>
                                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                        </Button>
                                    </li>
                                    <li>
                                        <a
                                            href="#cancel"
                                            onClick={(ev) => {
                                                ev.preventDefault();
                                                closeModal();
                                            }}
                                            className="link link-light"
                                        >
                                            Cancel
                                        </a>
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
export default ModalMoveToEmployee;
