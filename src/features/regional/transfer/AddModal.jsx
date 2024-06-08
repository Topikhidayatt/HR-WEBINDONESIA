import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { NumericFormat } from "react-number-format";
import { Form, Modal, ModalBody, Spinner } from "reactstrap";

import { formatNumber } from "@utils/Utils";
import { Button, Col, Icon, RSelect } from "@components/Component";
import { useEmployeeMiscViewMutation, useLazyCompanyMiscStackedDataQuery, useLazyEmployeeMiscListQuery } from "@utils/miscRegionalApi";

const AddModal = ({ modal, closeModal, onSubmit, formData, setFormData, isLoading: isLoadingData }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [employeeSelected, setEmployeeSelected] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [groups, setGroups] = useState([]);
    const [branchs, setBranchs] = useState([]);
    const [positions, setPositions] = useState([]);

    const [getEmployeeAPI] = useLazyEmployeeMiscListQuery();
    const [getEmployeeViewAPI] = useEmployeeMiscViewMutation();
    const [getCompanyStackedDataApi] = useLazyCompanyMiscStackedDataQuery();

    const getData = async () => {
        const { data: data } = await getCompanyStackedDataApi();
        const { data: employees } = await getEmployeeAPI();
        setGroups(data.groups);
        setEmployees(employees);
        setPositions(data.positions);
    }

    const handleEmployeeChange = async () => {
        setIsLoading(true);
        let { data } = await getEmployeeViewAPI(formData.employee.value);
        setTimeout(() => {
            setEmployeeSelected(data);
            setIsLoading(false);

            setFormData({ ...formData, group: null, branch: null, position: null, salary: null })
        }, 500);
    }

    const handleGroupChange = (val) => {
        setValue('group', val);
        setValue('branch', '');
        setBranchs(val.extras);
        setFormData({ ...formData, group: val, branch: '' })
    }

    const handleBranchChange = (val) => {
        setValue('branch', val);
        setFormData({ ...formData, branch: val });
    }

    const handlePositionChange = (val) => {
        setValue('position', val);
        setFormData({ ...formData, position: val });
    }

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const fileType = file.type;
            if (fileType.startsWith('image/') || fileType === 'application/pdf') {
                // Valid file type
                setValue('file', file);
                setFormData({ ...formData, file });
            }
        }
    };

    useEffect(() => {
        if (formData.employee && formData.type) {
            handleEmployeeChange();
        }

        reset(formData);
    }, [formData.employee, formData.type])

    useEffect(() => {
        if (modal) {
            getData();
        } else {
            setEmployees([]);
            setGroups([]);
            setBranchs([]);
            setPositions([]);
            setEmployeeSelected(null);
            setIsLoading(false);
        }
        reset()
    }, [modal]);

    useEffect(() => {

    })

    const { reset, register, handleSubmit, setValue, formState: { errors } } = useForm();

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
                    <h5 className="title">Add Transfer Request</h5>
                    <div className="mt-4">
                        <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Type <span className="text-danger">*</span></label>
                                    <div className="form-control-wrap">
                                        <RSelect
                                            options={[
                                                { label: 'Rotation', value: 'rotation' },
                                                { label: 'Promotion', value: 'promotion' },
                                                { label: 'Demotion', value: 'demotion' },
                                            ]}
                                            placeholder="Select Transfer Type"
                                            {...register('type', { required: "Type field is required" })}
                                            value={formData.type}
                                            onChange={(val) => {
                                                setValue('type', val)
                                                setFormData({ ...formData, type: val })
                                            }}
                                        />
                                    </div>
                                    {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                                </div>
                            </Col>

                            <Col md="12">
                                <div className="form-group">
                                    <label className="form-label">Employee</label>
                                    <div className="form-control-wrap">
                                        <RSelect
                                            options={employees.map((employee) => ({
                                                value: employee.employee_id,
                                                label: `(${employee.employee_nip}) ${employee.employee_name}`
                                            }))}
                                            placeholder="Select Employee"
                                            {...register('employee', { required: "Employee field is required" })}
                                            value={formData.employee}
                                            onChange={(val) => {
                                                setValue('employee', val)
                                                setFormData({ ...formData, employee: val })
                                            }}
                                        />
                                    </div>
                                    {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                                </div>
                            </Col>

                            {isLoading ? (
                                <div className="text-center py-5">
                                    <Spinner color="dark" />
                                </div>
                            ) : employeeSelected && (
                                <>
                                    <Col md="6">
                                        {formData.type?.value == 'rotation' && (
                                            <>
                                                <div className="form-group">
                                                    <label className="form-label">Current Group</label>
                                                    <input
                                                        type="text"
                                                        disabled
                                                        value={employeeSelected.company_group_name}
                                                        className="form-control"
                                                    />
                                                </div>

                                                <div className="form-group">
                                                    <label className="form-label">Current Branch</label>
                                                    <input
                                                        type="text"
                                                        disabled
                                                        value={employeeSelected.branch_name}
                                                        className="form-control"
                                                    />
                                                </div>
                                            </>
                                        )}

                                        <div className="form-group">
                                            <label className="form-label ">Current Position</label>
                                            <input
                                                type="text"
                                                disabled
                                                value={employeeSelected.position_name}
                                                className="form-control"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Current Salary</label>
                                            <input
                                                type="text"
                                                disabled
                                                value={`Rp. ${formatNumber(employeeSelected.employee_basic_salary)}`}
                                                className="form-control"
                                            />
                                        </div>
                                    </Col>
                                    <Col md="6">
                                        {formData.type?.value == 'rotation' && (
                                            <>
                                                <div className="form-group">
                                                    <label className="form-label">New Group <span className="text-danger">*</span></label>
                                                    <RSelect
                                                        placeholder="Select New Group"
                                                        options={groups.map((group) => ({ label: group.company_group_name, value: group.company_group_id, extras: group.company_branch }))}
                                                        {...register('group', { required: "Group field is required" })}
                                                        value={formData.group}
                                                        onChange={(val) => handleGroupChange(val)}
                                                    />
                                                    {errors.group && <span className="text-danger fs-11px fw-italic">{errors.group.message}</span>}
                                                </div>

                                                <div className="form-group">
                                                    <label className="form-label">New Branch</label>
                                                    <RSelect
                                                        placeholder="Select New Branch"
                                                        isDisabled={branchs.length == 0}
                                                        options={branchs.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
                                                        {...register('branch', { required: "Branch field is required" })}
                                                        value={formData.branch}
                                                        onChange={(val) => handleBranchChange(val)}
                                                    />
                                                    {errors.branch && <span className="text-danger fs-11px fw-italic">{errors.branch.message}</span>}
                                                </div>
                                            </>
                                        )}

                                        <div className="form-group">
                                            <label className="form-label">New Position</label>
                                            <RSelect
                                                placeholder="Select New Poisition"
                                                options={positions.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                                {...register('position', { required: "Position field is required" })}
                                                value={formData.position}
                                                onChange={(val) => handlePositionChange(val)}
                                            />
                                            {errors.position && <span className="text-danger fs-11px fw-italic">{errors.position.message}</span>}
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">New Salary</label>
                                            <NumericFormat
                                                prefix="Rp. "
                                                allowLeadingZeros={true}
                                                thousandSeparator=","
                                                value={formData.salary}
                                                {...register('salary', { required: "Salary field is required" })}
                                                onValueChange={(e) => {
                                                    setValue('salary', e.value);
                                                    setFormData({ ...formData, salary: e.value });
                                                }}
                                                className="form-control"
                                                placeholder="New Salary"
                                            />
                                            {errors.salary && <span className="text-danger fs-11px fw-italic">{errors.salary.message}</span>}
                                        </div>
                                    </Col>
                                    <Col md="6 mt-2">
                                        <div className="form-group">
                                            <label className="form-label">Document</label>
                                            <div className="form-control-wrap">
                                                <div className="form-file">
                                                    <input type="file" accept=".jpg, .jpeg, .png, .pdf" className="btn btn-outline-light" id="customMultipleFiles" onChange={handleFileChange} />
                                                </div>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col size="12" className="mt-4">
                                        <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                            <li>
                                                <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                                                    {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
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
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </ModalBody>
        </Modal>
    );
};
export default AddModal;
