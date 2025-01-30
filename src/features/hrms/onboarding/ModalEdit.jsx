import React, { useEffect, useState } from "react";

import _ from 'lodash';
import moment from "moment";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { useLazyCompanyMiscAdminQuery } from "@utils/miscHrmsApi";
import { Button, Col, Icon, RSelect } from "@components/Component";

const ModalEdit = ({ modal, closeModal, formData, setFormData, isLoading, onSubmit }) => {
    const [companies, setCompanies] = useState([]);
    const [groups, setGroups] = useState([]);
    const [branches, setBranches] = useState([]);
    const [positions, setPositions] = useState([]);

    const [isLoadingData, setIsLoadingData] = useState(false);

    const [getCompanyTreeApi] = useLazyCompanyMiscAdminQuery();

    const handleCompanyChange = (val) => {
        setGroups(val.groups);
        setPositions(val.positions);
        setFormData({ ...formData, company: val, group: '', branch: '', position: '' });
        setBranches([]);
    }

    const handleGroupChange = (val) => {
        setBranches(val.extras);
        setFormData({ ...formData, group: val, branch: '' });
    }

    const handleBranchChange = (val) => {
        setFormData({ ...formData, branch: val });
    }

    const getData = async () => {
        try {
            const { data } = await getCompanyTreeApi();
            setCompanies(data);

            if (formData?.company?.value) {
                const companySelected = data.find((item) => item.company_id == formData.company.value);

                setGroups(companySelected.groups);
                setPositions(companySelected.positions);

                if (_.isObject(formData.group)) {
                    const filteredGroups = companySelected.groups.find((item) => item.company_group_id == formData.group.value);
                    setBranches(filteredGroups.branches);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (modal) {
            setIsLoadingData(true);
            getData();
            setIsLoadingData(false);
        } else {
            setCompanies([]);
            setGroups([]);
            setBranches([]);
            setPositions([]);
        }
    }, [modal]);

    useEffect(() => {
        reset(formData);
    }, [formData]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    return (
        <Modal isOpen={modal} toggle={() => closeModal()} className="modal-dialog-centered" size="xl">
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
                    <h5 className="title">Edit Candidate</h5>
                    {isLoadingData ? (
                        <div className="text-center py-5"><Spinner color="dark" /></div>
                    ) : (
                        <div className="mt-4">
                            <Form className="row gy-2" noValidate onSubmit={handleSubmit(onSubmit)}>
                                <Col md="12">
                                    <div className=" mb-0  pt-2 mt-2 text-center mb-4">
                                        <h5>Personal Information</h5>
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Full Name <span className="text-danger fw-italic">*</span></label>
                                        <div className="form-control-wrap">
                                            <input
                                                type="text"
                                                {...register('name', { required: "Full Name field is required" })}
                                                value={formData.name}
                                                placeholder="Enter Full Name"
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                                                value={formData.ktp}
                                                placeholder="Enter No. KTP"
                                                onChange={(e) => setFormData({ ...formData, ktp: e.target.value })}
                                                className="form-control"
                                            />
                                        </div>
                                        {errors.ktp && <span className="text-danger fs-11px fw-italic">{errors.ktp.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Birth Place <span className="text-danger">*</span></label>
                                        <div className="form-control-wrap">
                                            <input
                                                type="text"
                                                {...register('birthplace', { required: "Birth Place field is required" })}
                                                value={formData.birthplace}
                                                placeholder="Enter Birth Place"
                                                onChange={(e) => setFormData({ ...formData, birthplace: e.target.value })}
                                                className="form-control"
                                            />
                                        </div>
                                        {errors.birthplace && <span className="text-danger fs-11px fw-italic">{errors.birthplace.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Birth Day <span className="text-danger">*</span></label>
                                        <div className="form-control-wrap">
                                            <DatePicker
                                                selected={formData.birthday}
                                                {...register('birthday', { required: "Birth Date field is required" })}
                                                className="form-control date-picker"
                                                placeholderText="Enter Birth Date"
                                                onChange={(val) => setFormData({ ...formData, birthday: val })}
                                                dateFormat={"dd MMMM y"}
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
                                        <label className="form-label">Phone Number</label>
                                        <div className="form-control-wrap">
                                            <input
                                                type="number"
                                                value={formData.phone}
                                                placeholder="Enter Phone Number (Optional)"
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="form-control"
                                            />
                                        </div>
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Email <span className="text-danger">*</span></label>
                                        <div className="form-control-wrap">
                                            <input
                                                type="email"
                                                {...register('email', { required: "Email field is required" })}
                                                value={formData.email}
                                                placeholder="Enter Email"
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="form-control"
                                            />
                                        </div>
                                        {errors.email && <span className="text-danger fs-11px fw-italic">{errors.email.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Last Study <span className="text-danger">*</span></label>
                                        <RSelect
                                            options={[
                                                { label: 'SD', value: 'SD' },
                                                { label: 'SMP', value: 'SMP' },
                                                { label: 'SMA', value: 'SMA' },
                                                { label: 'D3', value: 'D3' },
                                                { label: 'S1', value: 'S1' },
                                                { label: 'S2', value: 'S2' },
                                                { label: 'S3', value: 'S3' },
                                            ]}
                                            placeholder="Select Last Study"
                                            value={formData.study}
                                            {...register('study', { required: "Last Study field is required" })}
                                            onChange={(val) => setFormData({ ...formData, study: val })}
                                        />
                                        {errors.study && <span className="text-danger fs-11px fw-italic">{errors.study.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Referal</label>
                                        <div className="form-control-wrap">
                                            <input
                                                type="text"
                                                value={formData.referal}
                                                placeholder="Enter referal (Optional)"
                                                onChange={(e) => setFormData({ ...formData, referal: e.target.value })}
                                                className="form-control"
                                            />
                                        </div>
                                    </div>
                                </Col>
                                <Col md="12">
                                    <div className="form-group">
                                        <label className="form-label">Address</label>
                                        <div className="form-control-wrap">
                                            <textarea
                                                value={formData.address ?? ''}
                                                placeholder="Enter Address (Optional)"
                                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                                className="form-control-xl form-control no-resize"
                                            />
                                        </div>
                                    </div>
                                </Col>
                                <Col md="12">
                                    <div className=" mb-0  pt-2 mt-2 text-center mb-4">
                                        <h5>Professional Information</h5>
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Company <span className="text-danger">*</span></label>
                                        <RSelect
                                            menuPlacement="top"
                                            options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, groups: company.groups, positions: company.positions }))}
                                            value={formData.company}
                                            placeholder="Select Company"
                                            {...register('company', { required: "Company field is required" })}
                                            onChange={(val) => handleCompanyChange(val)}
                                        />
                                        {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Group <span className="text-danger">*</span></label>
                                        <RSelect
                                            menuPlacement="top"
                                            placeholder="Select Group"
                                            isDisabled={groups.length == 0}
                                            options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id, extras: group.branches }))}
                                            {...register('group', { required: "Group field is required" })}
                                            value={formData.group}
                                            onChange={(val) => handleGroupChange(val)}
                                        />
                                        {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Branch <span className="text-danger">*</span></label>
                                        <RSelect
                                            menuPlacement="top"
                                            placeholder="Select Branch"
                                            isDisabled={branches.length == 0}
                                            options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                                            {...register('branch', { required: "Branch field is required" })}
                                            value={formData.branch}
                                            onChange={(val) => handleBranchChange(val)}
                                        />
                                        {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Position <span className="text-danger">*</span></label>
                                        <RSelect
                                            menuPlacement="top"
                                            placeholder="Select Position"
                                            isDisabled={positions.length == 0}
                                            options={positions.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                            {...register('position', { required: "Position field is required" })}
                                            value={formData.position}
                                            onChange={(val) => setFormData({ ...formData, position: val })}
                                        />
                                        {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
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
                    )}
                </div>
            </ModalBody>
        </Modal>
    );
};
export default ModalEdit;
