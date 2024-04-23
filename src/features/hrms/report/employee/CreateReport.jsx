import React, { useEffect, useMemo, useState } from 'react'

import { debounce } from 'lodash';
import { Spinner } from 'reactstrap';
import SimpleBar from "simplebar-react";

import { findUpper } from '../../../../utils/Utils';
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { usePositionListQuery } from "../../../../utils/miscRegionalApi";
import { useLazyScheduleEmployeeListQuery, useScheduleCreateMutation } from './scheduleApi';
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, RSelect, Icon } from '../../../../components/Component';

const CreateReport = ({ open, month, year, refetch, toggle, alert, setReportList }) => {
    const [employees, setEmployees] = useState([]);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [employeeCheckboxes, setEmployeeCheckboxes] = useState([]);
    const [filterSearch, setFilterSearch] = useState('');
    const [filterPosTemp, setFilterPosTemp] = useState([]);

    const { data: positions } = usePositionListQuery();

    const [formData, setFormData] = useState({
        startJoin: null,
        endDate: null,
        endContractStart: null,
        endContractEnd: null
    });

    const onRangeChange = (dates) => {
        const [start, end] = dates;        
        setFormData({ ...formData, startJoin: start, endDate: end });
    };

    const onEndContract = (dates) => {
        const [start, end] = dates;        
        setFormData({ ...formData, endContractStart: start, endContractEnd: end });
    };

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const [getEmployeeScheduleApi, { isFetching, isLoading }] = useLazyScheduleEmployeeListQuery();
    const [createEmployeeScheduleApi] = useScheduleCreateMutation();

    const getData = async () => {
        const { data: employees } = await getEmployeeScheduleApi({ month, year, search: filterSearch, employees: employeeCheckboxes });
        setEmployees(employees);
    }

    const filterSearchChanges = useMemo(() => {
        return debounce((e) => {
            setFilterSearch(e.target.value);
        }, 300);
    }, []);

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
                        <BlockTitle tag="h5">Employee Report</BlockTitle>
                        <BlockDes>
                            <p>Input filter to generate report.</p>
                        </BlockDes>
                    </BlockHeadContent>
                </BlockHead>
                <Block>
                    <div className="form-group">
                    <ul className="custom-control-group w-100">
                        <li className='w-50'>
                            <div className="d-block custom-control custom-radio custom-control-pro no-control checked">
                                <input type="radio" name="isactive" className="custom-control-input" id="btnOnlyIconRadio1" checked />
                                <label className="w-100 justify-center custom-control-label" htmlFor="btnOnlyIconRadio1">
                                Active
                                </label>
                            </div>
                        </li>
                        <li className='w-50'>
                            <div className="d-block custom-control custom-radio custom-control-pro no-control checked">
                                <input type="radio" name="isactive" className="custom-control-input" id="btnOnlyIconRadio2" />
                                <label className="w-100 justify-center custom-control-label" htmlFor="btnOnlyIconRadio2">
                                Non-Active
                                </label>
                            </div>
                        </li>
                    </ul>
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
                    <div className="form-group">
                        <label className="form-label">Gender</label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={[
                                    {value: 'Laki-laki', label: 'Laki-laki'},
                                    {value: 'Perempuan', label: 'Perempuan'}
                                ]}
                                className="w-full"
                                placeholder="Filter Gender"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Status PTKP</label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={[
                                    {value: 'K0', label: 'K0'},
                                    {value: 'TK', label: 'TK'},
                                    {value: 'K1', label: 'K1'}
                                ]}
                                className="w-full"
                                placeholder="Filter Status PTKP"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Religion</label>
                        <div className="form-wrap">
                            <RSelect
                                isMulti
                                options={[
                                    {value: 'Islam', label: 'Islam'},
                                    {value: 'Kristen', label: 'Kristen'},
                                    {value: 'Katolik', label: 'Katolik'}
                                ]}
                                className="w-full"
                                placeholder="Filter Religion"
                                value={filterPosTemp}
                                onChange={(val) => setFilterPosTemp(val)}
                            />
                        </div>
                        {errors.employee && <span className="text-danger fs-11px fw-italic">{errors.employee.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Join Date</label>
                        <DatePicker
                            selected={formData.startJoin}
                            startDate={formData.startJoin}
                            endDate={formData.endDate}
                            selectsRange
                            className="form-control date-picker"
                            onChange={onRangeChange}
                            dateFormat={"dd MMMM Y"}
                        />
                        {errors.startJoin && <span className="text-danger fs-11px fw-italic">{errors.startJoin.message}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">End Contract</label>
                        <DatePicker
                            selected={formData.endContractStart}
                            startDate={formData.endContractStart}
                            endDate={formData.endContractEnd}
                            selectsRange
                            className="form-control date-picker"
                            onChange={onEndContract}
                            dateFormat={"dd MMMM Y"}
                        />
                        {errors.endContractStart && <span className="text-danger fs-11px fw-italic">{errors.endContractStart.message}</span>}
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