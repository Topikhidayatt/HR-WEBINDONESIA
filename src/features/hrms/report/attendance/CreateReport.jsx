import React, { useEffect, useState } from 'react'

import SimpleBar from "simplebar-react";
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Row, Spinner } from 'reactstrap';

import { useLazyCompanyMiscAdminQuery } from '@utils/miscHrmsApi';
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, RSelect, RSelectAsync } from '@components/Component';

import { useLazyEmployeeListQuery } from '../../employee/active/employeeApi';

const CreateReport = ({ open, formData, setFormData, onSubmit, isLoading }) => {
    const [companies, setCompanies] = useState([]);
    const [groups, setGroups] = useState([]);
    const [branches, setBranches] = useState([]);
    const [positions, setPositions] = useState([]);
    const [employees, setEmployees] = useState([]);

    const [getDataCompanyApi] = useLazyCompanyMiscAdminQuery();
    const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery()

    const getData = async () => {
        const { data: companies } = await getDataCompanyApi();
        setCompanies(companies);
    }

    useEffect(() => {
        if (open && formData.company?.value == undefined) {
            getData();
        }
    }, [open]);

    useEffect(() => {
        reset(formData)
    }, [formData]);

    const handleCompanyChange = async (val) => {
        setFormData({ ...formData, branch: [], group: null, positions: [], employee: [], company: val });
        setGroups(val.groups);
        setPositions(val.positions);
        setBranches([]);
        const { data: employees } = await getEmployeeByCompanyApi({
            company: val.value,
        });

        setEmployees(employees.docs);
    }

    const handleGroupChange = (val) => {
        setFormData({ ...formData, branch: [], group: val });
        setBranches(val.branches);
    }

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const promiseOptions = (value, cb) => {
        getEmployeeByCompanyApi({
            company: formData.company?.value,
            group: formData.group?.value,
            branch: formData?.branch?.map((item) => item.value),
            position: formData?.position?.map((item) => item.value),
            search: value,
        }).then(({ data }) => {
            cb(data.docs.map((employee) => ({ label: `(${employee.employee_nip}) ${employee.employee_name}`, value: employee.employee_id })))
        })
    }

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">Attendance Report</BlockTitle>
                        <BlockDes>
                            <p>Input filter to generate report.</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Form className="row gy-4" noValidate onSubmit={handleSubmit(onSubmit)}>
                    <Block>
                        <div className="form-group">
                            <label className="form-label">Type <sup className="text-danger">*</sup></label>
                            <div className="form-wrap">
                                <RSelect
                                    options={[
                                        { label: 'Summary', value: 'summary' },
                                        { label: 'Detail', value: 'detail' },
                                    ]}
                                    value={formData.type}
                                    {...register('type', { required: "Attendance Report Type Field Is Required" })}
                                    className="w-full"
                                    placeholder="Report Type"
                                    onChange={(val) => setFormData({ ...formData, type: val })}
                                />
                            </div>
                            {errors.type && <span className="text-danger fs-11px fw-italic">{errors.type.message}</span>}
                        </div>
                        {formData.type?.value == 'summary' ? (
                            <Row>
                                <div className="form-group col-md-6">
                                    <label className="form-label">Start Date <span className='text-danger'>*</span></label>
                                    <DatePicker
                                        selected={formData.startDate}
                                        maxDate={formData.endDate ?? new Date()}
                                        placeholderText='Start Date Attendance'
                                        className="form-control date-picker"
                                        dateFormat={"dd MMMM Y"}
                                        onChange={(val) => setFormData({ ...formData, startDate: val })}
                                    />
                                    {errors.startDate && <span className="text-danger fs-11px fw-italic">{errors.startDate.message}</span>}
                                </div>
                                <div className="form-group col-md-6">
                                    <label className="form-label">End Date <span className="text-danger">*</span></label>
                                    <DatePicker
                                        selected={formData.endDate}
                                        minDate={formData.startDate ?? new Date()}
                                        placeholderText='End Date Attendance'
                                        className="form-control date-picker"
                                        onChange={(val) => setFormData({ ...formData, endDate: val })}
                                        dateFormat={"dd MMMM Y"}
                                    />
                                    {errors.endDate && <span className="text-danger fs-11px fw-italic">{errors.endDate.message}</span>}
                                </div>
                            </Row>
                        ) : (
                            <div className="form-group">
                                <label className="form-label">Periode <span className="text-danger"></span></label>
                                <DatePicker
                                    selected={formData.periode}
                                    maxDate={new Date()}
                                    showMonthYearPicker
                                    placeholderText='Attendance Periode'
                                    className="form-control date-picker"
                                    onChange={(val) => setFormData({ ...formData, periode: val })}
                                    dateFormat={"MMMM Y"}
                                />
                                {errors.startDate && <span className="text-danger fs-11px fw-italic">{errors.startDate.message}</span>}
                            </div>
                        )}
                        <div className="form-group">
                            <label className="form-label">Company <sup className="text-danger">*</sup></label>
                            <div className="form-wrap">
                                <RSelect
                                    options={companies?.map((item) => ({
                                        label: item.company_name,
                                        value: item.company_id,
                                        groups: item.groups,
                                        positions: item.positions,
                                    }))}
                                    value={formData.company}
                                    {...register('company', { required: "Company Field Is Required" })}
                                    className="w-full"
                                    placeholder="Select Company"
                                    onChange={(val) => handleCompanyChange(val)}
                                />
                            </div>
                            {errors.company && <span className="text-danger fs-11px fw-italic">{errors.company.message}</span>}
                        </div>
                        <div className="form-group">
                            <label className="form-label">Group</label>
                            <div className="form-wrap">
                                <RSelect
                                    isDisabled={groups.length == 0}
                                    options={groups?.map((item) => ({
                                        label: item.company_group_name,
                                        value: item.company_group_id,
                                        branches: item.branches,
                                    }))}
                                    className="w-full"
                                    placeholder="Select Group"
                                    value={formData.group}
                                    onChange={(val) => handleGroupChange(val)}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Branch</label>
                            <div className="form-wrap">
                                <RSelect
                                    isMulti
                                    isDisabled={branches.length == 0}
                                    options={branches?.map((item) => ({
                                        label: item.branch_name,
                                        value: item.branch_id,
                                    }))}
                                    className="w-full"
                                    placeholder="Select Branch"
                                    value={formData.branch}
                                    onChange={(val) => setFormData({ ...formData, branch: val })}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Position</label>
                            <div className="form-wrap">
                                <RSelect
                                    isMulti
                                    isDisabled={positions.length == 0}
                                    options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                    className="w-full"
                                    placeholder="Select Position"
                                    value={formData.position}
                                    onChange={(val) => setFormData({ ...formData, position: val })}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Employee </label>
                            <div className="form-control-wrap">
                                <RSelectAsync
                                    isMulti
                                    isDisabled={employees.length == 0}
                                    loadOptions={promiseOptions}
                                    className="w-full"
                                    placeholder="Search Employee"
                                    value={formData.employee}
                                    onChange={(val) => setFormData({ ...formData, employee: val })}
                                />
                            </div>
                        </div>
                        <Button color="primary" size="md" type="submit" disabled={isLoading}>
                            {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                        </Button>
                    </Block>
                </Form>
            </SimpleBar>
        </>
    )
}

export default CreateReport;