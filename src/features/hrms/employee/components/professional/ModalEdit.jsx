import React, { useEffect, useState } from "react";

import _ from 'lodash';
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyCompanyMiscAdminQuery } from "../../../../../utils/miscHrmsApi";
import { Button, Col, Icon, RSelect } from "../../../../../components/Component";
import moment from "moment";

const ModalEdit = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, company }) => {
    const [groups, setGroups] = useState([]);
    const [branches, setBranches] = useState([]);
    const [subBranches, setSubBranches] = useState([]);
    const [positions, setPositions] = useState([]);

    const [getCompanyTreeApi] = useLazyCompanyMiscAdminQuery();

    const getData = async () => {
        try {
            const { data } = await getCompanyTreeApi({ company: company });

            setGroups(data.groups);
            setPositions(data.positions);

            if (_.isObject(formData.group)) {
                const filteredGroups = data.groups.find((item) => item.company_group_id == formData.group.value);
                setBranches(filteredGroups.branches);

                if (_.isObject(formData.subbranch)) {
                    const filteredBranch = filteredGroups.branches.find((item) => item.branch_id == formData.subbranch.value);
                    console.log(subBranches);
                    setSubBranches(filteredBranch.subbranches);
                }
            }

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

    const handleGroupChange = (val) => {
        setBranches(val.branches);
        setSubBranches([]);
        setFormData({ ...formData, group: val, branch: '', subbranches: '' })
    }

    const handleBranchChange = (val) => {
        setSubBranches(val.subbranches);
        setFormData({ ...formData, branch: val, subbranches: '' })
    }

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
                    <h5 className="title">Edit Professional Information</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        value={formData.company}
                                        placeholder="Enter Name"
                                        className="form-control"
                                        disabled={true}
                                    />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Group <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id, branches: group.branches }))}
                                        value={formData.group}
                                        placeholder="Select Company Group"
                                        {...register('group', { required: "Company Group field is required" })}
                                        onChange={(val) => handleGroupChange(val)}
                                    />
                                    {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Branch <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        isDisabled={branches.length == 0}
                                        options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id, subbranches: branch.subbranches }))}
                                        value={formData.branch}
                                        placeholder="Select Branch"
                                        {...register('group', { required: "Branch field is required" })}
                                        onChange={(val) => handleBranchChange(val)}
                                    />
                                    {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Sub-Branch</label>
                                    <RSelect
                                        isDisabled={subBranches.length == 0}
                                        options={subBranches.map((subbranch) => ({ label: subbranch.subbranch_name, value: subbranch.subbranch_id }))}
                                        value={formData.subbranch}
                                        placeholder="Select Sub-Branch"
                                        onChange={(val) => setFormData({ ...formData, subbranch: val })}
                                    />
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Position <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={positions.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                        value={formData.position}
                                        placeholder="Select Employe Position"
                                        {...register('position', { required: "Position field is required" })}
                                        onChange={(val) => setFormData({ ...formData, position: val })}
                                    />
                                    {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Join Date <sup className="text-danger fw-italic">*</sup></label>
                                    <DatePicker
                                        placeholderText="Employ Join Date"
                                        {...register('join', { required: "Join Date field is required" })}
                                        selected={formData.join}
                                        onChange={(val) => setFormData({ ...formData, join: val })}
                                        className="form-control date-picker"
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dateFormat="dd MMMM y"
                                        dropdownMode="select"
                                    />
                                    {errors.join && <span className="text-danger fs-11px fw-italic">{errors.join.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Start Date <sup className="text-danger fw-italic">*</sup></label>
                                    <DatePicker
                                        placeholderText="Employ Start Date"
                                        {...register('start', { required: "Start Date field is required" })}
                                        selected={formData.start != 'Invalid Date' ? formData.start : new Date()}
                                        onChange={(val) => setFormData({ ...formData, start: val })}
                                        className="form-control date-picker"
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dateFormat="dd MMMM y"
                                        dropdownMode="select"
                                    />
                                    {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">End Date <sup className="text-danger fw-italic">*</sup></label>
                                    <DatePicker
                                        placeholderText="Employ End Date"
                                        {...register('end', { required: "End Date field is required" })}
                                        selected={formData.end != 'Invalid Date' ? moment(formData.end).toDate() : new Date()}
                                        onChange={(val) => setFormData({ ...formData, end: val })}
                                        className="form-control date-picker"
                                        maxDate={moment().add(56, 'year').toDate()}
                                        minDate={moment().subtract(56, 'year').toDate()}
                                        showMonthDropdown
                                        showYearDropdown
                                        scrollableYearDropdown
                                        dateFormat="dd MMMM y"
                                        dropdownMode="select"
                                    />
                                    {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Attendance Method <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={[
                                            { label: 'By Location', value: 0 },
                                            { label: 'Open Location', value: 1 },
                                        ]}
                                        value={formData.attendance}
                                        placeholder="Select Attendance Method"
                                        {...register('attendance', { required: "Attendance Method field is required" })}
                                        onChange={(val) => setFormData({ ...formData, attendance: val })}
                                    />
                                    {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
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
        </Modal >
    );
};
export default ModalEdit;
