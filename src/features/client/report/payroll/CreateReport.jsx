import React, { useEffect, useMemo, useState } from 'react'

import { debounce } from 'lodash';
import { Spinner } from 'reactstrap';
import SimpleBar from "simplebar-react";

import { findUpper } from '../../../../utils/Utils';
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { usePositionListQuery } from "../../../../utils/miscRegionalApi";
import { useLazyScheduleEmployeeListQuery, useScheduleCreateMutation } from './scheduleApi';
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, RSelect } from '../../../../components/Component';

const CreateReport = ({ open, month, year, refetch, toggle, alert, setReportList }) => {
    const [employees, setEmployees] = useState([]);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
    const [filterSearch, setFilterSearch] = useState('');
    const [filterPosTemp, setFilterPosTemp] = useState([]);

    const { data: positions } = usePositionListQuery();

    const [formData, setFormData] = useState({
        startDate: null,
        endDate: null
    });

    const onRangeChange = (dates) => {
        const [start, end] = dates;        
        setFormData({ ...formData, startDate: start, endDate: end });
    };

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const [getEmployeeScheduleApi, { isFetching, isLoading }] = useLazyScheduleEmployeeListQuery();
    const [createEmployeeScheduleApi] = useScheduleCreateMutation();

    const getData = async () => {
        const { data: employees } = await getEmployeeScheduleApi({ month, year, search: filterSearch, employees: employeeCheckboxes });
        setEmployees(employees);
    }

    useEffect(() => {
        if (open) {
            getData();
        } else {
            setEmployees([]);
        }
    }, [open, filterSearch, employeeCheckboxes]);

    const onCreateSubmit = async () => {
        try {
            setIsLoadingData(true);
            let data = await createEmployeeScheduleApi({
                year,
                month,
                employees: employeeCheckboxes,
            }).unwrap();

            alert({
                open: true,
                message: data.message,
                type: 'success',
            })
        } catch (err) {
            alert({
                open: true,
                message: err?.data?.data ?? err.message,
                type: 'danger',
            })
        } finally {
            await refetch();
            setEmployeeCheckboxes([]);
            setIsLoadingData(false);
            setReportList(true);
            toggle();
        }
    };

    // Function to handle checking/unchecking all employee checkboxes
    const onCheckboxAll = () => {
        // Check if all checkboxes are already checked
        const allChecked = employeeCheckboxes.length === employees?.docs?.length;
        const empsChecked = allChecked ? [] : employees?.docs?.map((data) => data.employee_id);
        setEmployeeCheckboxes(empsChecked);
    };

    // Function to handle checking/unchecking an individual employee checkbox
    const onCheckboxSingle = async (value) => {

        // Check if the checkbox corresponding to the given value is already checked
        const isChecked = employeeCheckboxes.includes(value);
        const updatedCheckboxes = isChecked
            ? employeeCheckboxes.filter((id) => id !== value)
            : [...employeeCheckboxes, value];
        setEmployeeCheckboxes(updatedCheckboxes);
    };

    return (
        <>
            <SimpleBar className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
                <BlockHead>
                    <BlockHeadContent>
                        <BlockTitle tag="h5">Pra-Invoice Report</BlockTitle>
                        <BlockDes>
                            <p>Input filter to generate report.</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Block>
                    <div className="form-group">
                        <label className="form-label">Pra-Invoice Periode</label>
                        <RSelect
                            isMulti
                            options={[
                                {value: 'PT UG Mandiri', label: 'PT UG Mandiri'},
                                {value: 'Bank Mandiri', label: 'Bank Mandiri'}
                            ]}
                            className="w-full"
                            placeholder="Select Periode"
                            value={filterPosTemp}
                            onChange={(val) => setFilterPosTemp(val)}
                        />
                        {errors.startDate && <span className="text-danger fs-11px fw-italic">{errors.startDate.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Company<sup>*</sup></label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={[
                                    {value: 'PT UG Mandiri', label: 'PT UG Mandiri'},
                                    {value: 'Bank Mandiri', label: 'Bank Mandiri'}
                                ]}
                                className="w-full"
                                placeholder="Select Company"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Group</label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={[
                                    {value: 'PT UG Mandiri', label: 'PT UG Mandiri'},
                                    {value: 'Bank Mandiri', label: 'Bank Mandiri'}
                                ]}
                                className="w-full"
                                placeholder="Filter Group"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Branch</label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={[
                                    {value: 'PT UG Mandiri', label: 'PT UG Mandiri'},
                                    {value: 'Bank Mandiri', label: 'Bank Mandiri'}
                                ]}
                                className="w-full"
                                placeholder="Filter Branch"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Position</label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
                                className="w-full"
                                placeholder="Filter Position"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Employee NIP</label>
                        <div className="form-control-wrap">
                            <input type="text" className="form-control" name="nip" placeholder='Leave blank to get any NIP' />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Employee Name</label>
                        <div className="form-control-wrap">
                            <input type="text" className="form-control" name="name" placeholder='Leave blank to get any employee name' />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>                  
                    <Button color="primary" type="button" disabled={isLoadingData} onClick={onCreateSubmit}>
                        {isLoadingData ? <Spinner color="light" size={"sm"} /> : "View Report"}
                    </Button>
                </Block>
            </SimpleBar>
        </>
    )
}

export default CreateReport;