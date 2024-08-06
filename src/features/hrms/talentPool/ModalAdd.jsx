import React, { useEffect, useState } from "react";

import _ from 'lodash';
import moment from "moment";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RCreatableSelect, RSelect } from "@components/Component";

import { useLazyTalentRoleListQuery } from "../applicant/talentRoleApi";

const ModalAdd = ({ modal, closeModal, isLoading, onSubmit, defaultValue }) => {
    const { reset, register, handleSubmit, getValues, setValue, formState: { errors } } = useForm();

    const [talentRoles, setTalentRoles] = useState([]);
    const [getTalentRolesApi] = useLazyTalentRoleListQuery();

    const handleCreateTag = (value) => {
        const uniqueId = _.uniqueId('TLI');
        let newTags = { role_name: value, role_id: uniqueId };
        setTalentRoles([...talentRoles, newTags]);
        setValue('roles', [...(getValues('roles') ?? []), { label: value, value: uniqueId }]);
    }

    const getData = async () => {
        try {
            const { data: talentRoles } = await getTalentRolesApi();
            setTalentRoles(talentRoles);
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
        reset({
            name: defaultValue?.fullname ?? '',
            email: defaultValue?.email ?? '',
            address: defaultValue?.address ?? '',
            phone: defaultValue?.phone ?? '',
            birthplace: defaultValue?.birthplace ?? '',
            birthday: defaultValue?.birthday ?? '',
            study: defaultValue?.study ?? '',
            ktp: defaultValue?.ktp ?? '',
            referal: defaultValue?.referal ?? '',
            roles: [],
        });
    }, [defaultValue, reset]);

    const [study] = useState([
        { label: 'SD', value: 'SD' },
        { label: 'SMP', value: 'SMP' },
        { label: 'SMA', value: 'SMA' },
        { label: 'D3', value: 'D3' },
        { label: 'S1', value: 'S1' },
        { label: 'S2', value: 'S2' },
        { label: 'S3', value: 'S3' },
    ]);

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
                    <h5 className="title">Add New Talent</h5>
                    <div className="mt-4">
                        <Form className="row gy-2" noValidate onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Full Name <span className="text-danger fw-italic">*</span></label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="text"
                                            {...register('name', { required: "Full Name field is required" })}
                                            placeholder="Enter Full Name"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.name && <span className="text-danger fs-11px fw-italic">{errors.name.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">No. KTP <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="number"
                                            {...register('ktp', { required: "No. KTP field is required" })}
                                            placeholder="Enter No. KTP"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.ktp && <span className="text-danger fs-11px fw-italic">{errors.ktp.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Email <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="email"
                                            {...register('email', { required: "Email field is required" })}
                                            placeholder="Enter Email"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.email && <span className="text-danger fs-11px fw-italic">{errors.email.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Phone Number <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="number"
                                            {...register('phone', { required: "No. KTP field is required" })}
                                            placeholder="Enter Phone Number"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.phone && <span className="text-danger fs-11px fw-italic">{errors.phone.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Birthplace <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="text"
                                            {...register('birthplace', { required: "Birthplace field is required" })}
                                            placeholder="Enter Birthplace"
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.birthplace && <span className="text-danger fs-11px fw-italic">{errors.birthplace.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Birthday <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <DatePicker
                                            selected={getValues('birthday')}
                                            {...register('birthday', { required: "Birthday field is required" })}
                                            className="form-control date-picker"
                                            placeholderText="Enter Birthday"
                                            onChange={(val) => {
                                                reset({ ...getValues(), birthday: val });
                                            }}
                                            dateFormat={"dd MMMM Y"}
                                            maxDate={new Date()}
                                            minDate={moment().subtract(56, 'year').toDate()}
                                            showMonthDropdown
                                            showYearDropdown
                                            scrollableYearDropdown
                                            dropdownMode="select"
                                        />
                                    </div>
                                    {errors.birthday && <span className="text-danger fs-11px fw-italic">{errors.birthday.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Gender <span className="text-danger">*</span></label>
                                    <RSelect
                                        options={[
                                            { value: 'Laki-laki', label: 'Laki-laki' },
                                            { value: 'Perempuan', label: 'Perempuan' },
                                        ]}
                                        placeholder="Select Gender"
                                        {...register('gender', { required: "Gender field is required" })}
                                        onChange={(val) => {
                                            reset({ ...getValues(), gender: val });
                                        }}
                                    />
                                    {errors.gender && <span className="text-danger fs-11px fw-italic">{errors.gender.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Last Study <sup className="text-danger">*</sup></label>
                                    <RSelect
                                        options={study}
                                        placeholder="Select Last Study"
                                        {...register('study', { required: "Last Study field is required" })}
                                        onChange={(val) => reset({ ...getValues(), study: val })}
                                    />
                                    {errors.study && <span className="text-danger fs-11px fw-italic">{errors.study.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Talent Roles <span className="text-danger">*</span></label>
                                    <RCreatableSelect
                                        isMulti
                                        onCreateOption={handleCreateTag}
                                        options={talentRoles?.map((talentRole) => ({ label: talentRole.role_name, value: talentRole.role_id }))}
                                        {...register('roles', { required: "Talent Roles is required" })}
                                        value={getValues('roles')}
                                        placeholder="Select Talent Roles"
                                        onChange={(val) => reset({ ...getValues(), roles: val })}
                                    />
                                    {errors.roles && <span className="text-danger fs-11px fw-italic">{errors.roles.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Referal</label>
                                    <div className="form-control-wrap">
                                        <input
                                            type="text"
                                            {...register('referal')}
                                            placeholder="Enter Referal (Optional)"
                                            className="form-control"
                                        />
                                    </div>
                                </div>
                            </Col>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Address <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <textarea
                                            placeholder="Enter Address"
                                            {...register('address', { required: "address field is required" })}
                                            className="form-control-xl form-control no-resize"
                                        />
                                    </div>
                                    {errors.address && <span className="text-danger fs-11px fw-italic">{errors.address.message}</span>}
                                </div>
                            </Col>
                            <hr />
                            <Col size="12" className="mt-1">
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
export default ModalAdd;
