import React, { useEffect, useState } from 'react'

import SimpleBar from "simplebar-react";
import { useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import { Form, Row, Spinner } from 'reactstrap';

import { useLazyPositionMiscListQuery } from '@utils/miscRegionalApi';
import { Block, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, RSelect, RSelectAsync } from '@components/Component';

import { useLazyEmployeeListQuery } from '../../employee/active/employeeApi';

const CreateReport = ({ open, formData, setFormData, onSubmit, isLoading }) => {
    const [positions, setPositions] = useState([]);

    const [getEmployeeByCompanyApi] = useLazyEmployeeListQuery()
    const [getPositionApi] = useLazyPositionMiscListQuery();

    const getData = async () => {
        const { data: positions } = await getPositionApi();
        setPositions(positions);
    }

    useEffect(() => {
        if (open && formData.position.length == 0) {
            getData();
        }
    }, [open]);

    useEffect(() => {
        reset(formData)
    }, [formData]);


    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    const promiseOptions = (value, cb) => {
        getEmployeeByCompanyApi({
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
                                        dateFormat={"dd MMMM y"}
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
                                        dateFormat={"dd MMMM y"}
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
                            <label className="form-label">Position</label>
                            <div className="form-wrap">
                                <RSelect
                                    isMulti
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
                                    loadOptions={promiseOptions}
                                    className="w-full"
                                    placeholder="Search Employee"
                                    value={formData.employee}
                                    onChange={(val) => setFormData({ ...formData, employee: val })}
                                    noOptionsMessage={({ inputValue }) => {
                                        if (inputValue == '') {
                                            return 'Search Employee'
                                        } else {
                                            return 'No Employee Found\'s';
                                        }
                                    }}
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