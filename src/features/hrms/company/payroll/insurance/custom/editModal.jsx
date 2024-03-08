import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { Button, Col, Icon, RSelect } from "../../../../../../components/Component";
import { useLazyGroupListQuery } from "../../../group/groupApi";
import { useLazyCompanyInsuranceListQuery } from "../default/companyInsuranceApi";

const EditModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading, id }) => {
    const [groups, setGroups] = useState([]);
    const [insurances, setInsurance] = useState([]);

    const [getGroupApi] = useLazyGroupListQuery();
    const [getInsuranceApi] = useLazyCompanyInsuranceListQuery();

    const getData = async () => {
        const { data: groups } = await getGroupApi({ id });
        const { data: insurances } = await getInsuranceApi({ id });
        setInsurance(insurances);
        setGroups(groups);
    }

    useEffect(() => {
        if (modal) {
            getData();
        } else {
            setGroups([]);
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
                    <h5 className="title">Edit Insurance Group</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Group <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        options={groups?.map((group) => ({ label: group.company_group_name, value: group.company_group_id }))}
                                        value={formData.group}
                                        placeholder="Select Group"
                                        {...register('group', { required: "Group field is required" })}
                                        onChange={(val) => setFormData({ ...formData, group: val })}
                                    />
                                    {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Insurance Type <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.insurance}
                                        options={insurances?.map((insurance) => ({ label: insurance.insurance_name, value: insurance.insurance_id, }))}
                                        placeholder="Select Insurance Type"
                                        {...register('insurance', { required: "Insurance Type field is required" })}
                                        onChange={(val) => setFormData({ ...formData, insurance: val })}
                                    />
                                    {errors.insurance && <span className="text-danger fs-11px fw-italic">{errors.insurance.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Type <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.type}
                                        options={[
                                            { label: 'Fix Price', value: 0 },
                                            { label: 'Percent (Basic Salary)', value: 1 },
                                            { label: 'Percent (Wage)', value: 2 },
                                            { label: 'Percent (UMP)', value: 3 },
                                        ]}
                                        placeholder="Select Type"
                                        {...register('type', { required: "Type field is required" })}
                                        onChange={(val) => setFormData({ ...formData, type: val })}
                                    />
                                    {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Employee Deduction <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('employee', { required: "Employee Deduction field is required" })}
                                        value={formData.employee}
                                        placeholder="Enter Employee Deduction"
                                        onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Company Expenses <sup className="text-danger fw-italic">*</sup></label>
                                    <input
                                        type="text"
                                        {...register('company', { required: "Company Expenses field is required" })}
                                        value={formData.company}
                                        placeholder="Enter Company Expenses"
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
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
export default EditModal;
