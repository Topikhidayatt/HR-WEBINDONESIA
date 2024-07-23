import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "@components/Component";

import { useLazyCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";

const ModalMoveToOnboarding = ({ modal, closeModal, formData, setFormData, isLoading, onSubmit }) => {
    const [companies, setCompanies] = useState([]);
    const [groups, setGroups] = useState([]);
    const [branches, setBranches] = useState([]);
    const [positions, setPositions] = useState([]);

    const [isLoadingData, setIsLoadingData] = useState(false);

    const [getCompanyApi] = useLazyCompanyMiscAdminQuery();

    const handleCompanyChange = (val) => {
        setGroups(val.groups);
        setPositions(val.positions);
        setFormData({ ...formData, company: val, group: '', branch: '', position: '' });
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
            const { data: companies } = await getCompanyApi();
            setCompanies(companies);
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
                    <h5 className="title">Move To Onboarding</h5>
                    {isLoadingData ? (
                        <div className="text-center py-5"><Spinner color="dark" /></div>
                    ) : (
                        <div className="mt-4">
                            <Form className="row gy-2" noValidate onSubmit={handleSubmit(onSubmit)}>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Company <sup className="text-danger">*</sup></label>
                                        <RSelect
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
                                        <label className="form-label">Group <sup className="text-danger">*</sup></label>
                                        <RSelect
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
                                        <label className="form-label">Branch <sup className="text-danger">*</sup></label>
                                        <RSelect
                                            placeholder="Select Branch"
                                            isDisabled={branches.length == 0}
                                            options={branches.map((branch) => ({ label: branch.branch_name, value: branch.branch_id, extras: branch.subbranches }))}
                                            {...register('branch', { required: "Branch field is required" })}
                                            value={formData.branch}
                                            onChange={(val) => handleBranchChange(val)}
                                        />
                                        {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                                    </div>
                                </Col>
                                <Col md="6">
                                    <div className="form-group">
                                        <label className="form-label">Position <sup className="text-danger">*</sup></label>
                                        <RSelect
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

export default ModalMoveToOnboarding;
