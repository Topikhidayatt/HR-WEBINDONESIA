import React, { useEffect, useState } from 'react';

import moment from 'moment';
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import { useCompanyScheduleUpdateMutation, useCompanyScheduleViewQuery } from './companyScheduleApi';
import { Block, Button, Icon, RSelect } from "../../../../components/Component";
import useAccess from '../../../../utils/access';

export default function ScheduleTab({ id }) {
    const { canAccess } = useAccess();

    const [isLoadingData, setIsLoadingData] = useState(false);
    const [alert, setAlert] = useState({ type: '', message: '', open: false });

    const [editCompanyScheduleApi] = useCompanyScheduleUpdateMutation();
    const { data: schedule, refetch } = useCompanyScheduleViewQuery(id);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();
    const [formData, setFormData] = useState({
        holiday: '',
        start: null,
        end: null,
        overtime: null,
        satStart: null,
        satEnd: null,
        satOvertime: null
    });

    useEffect(() => {
        if (schedule) {
            setFormData({
                holiday: { label: schedule.company_weekly_holiday == 1 ? 'Sunday' : 'Saturday & Sunday', value: schedule.company_weekly_holiday },
                start: moment(schedule.company_start_hours, 'HH:mm').toDate(),
                end: schedule.company_end_hours != null ? moment(schedule.company_end_hours, 'HH:mm').toDate() : null,
                overtime: schedule.company_start_overtime != null ? moment(schedule.company_start_overtime, 'HH:mm').toDate() : null,
                satStart: schedule.company_sat_start_hours != null ? moment(schedule.company_sat_start_hours, 'HH:mm').toDate() : null,
                satEnd: schedule.company_sat_end_hours != null ? moment(schedule.company_sat_end_hours, 'HH:mm').toDate() : null,
                satOvertime: schedule.company_sat_start_overtime != null ? moment(schedule.company_sat_start_overtime, 'HH:mm').toDate() : null,
            });
        }
    }, [schedule]);

    useEffect(() => {
        reset(formData)
    }, [formData, schedule]);

    useEffect(() => {
        if (alert.open) {
            setTimeout(() => {
                setAlert({
                    type: '',
                    message: '',
                    open: false,
                })
            }, 5000);
        }
    }, [alert]);

    const onSubmit = async (submitData) => {
        try {
            setIsLoadingData(true);

            let body = {
                holiday: submitData.holiday.value,
                start: moment(submitData.start).format('HH:mm'),
                end: moment(submitData.end).format('HH:mm'),
                overtime: moment(submitData.overtime).format('HH:mm'),
                satStart: null,
                satEnd: null,
                satOvertime: null
            }

            if (body.holiday == 1) {
                body.satStart = moment(submitData.satStart).format('HH:mm')
                body.satEnd = moment(submitData.satEnd).format('HH:mm')
                body.satOvertime = moment(submitData.satOvertime).format('HH:mm')
            }

            await editCompanyScheduleApi({ id, body }).unwrap();

            setAlert({
                open: true,
                message: 'Company Schedule Has Been Updated',
                type: 'success',
            })
        } catch (error) {
            setAlert({
                open: true,
                message: error?.data?.message || error.message || 'Internal Server Error',
                type: 'danger',
            });
        } finally {
            setIsLoadingData(false);
            await refetch();
        }
    }

    const handleWeeklyHolidayChange = (value) => {
        setFormData({ ...formData, holiday: value, satStart: null, satEnd: null, satOvertime: null });
    }

    return (
        <React.Fragment>
            {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                <Icon name="check-circle" />
                {alert.message}
            </UncontrolledAlert>}
            <Block className="mt-4">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <Col sm="12" md="3">
                            <h5>Schedule Setting</h5>
                            <p>Manage employee schedule setting of current company.</p>
                        </Col>
                        <Col sm="12" md="8">
                            <div className="form-group col-md-4">
                                <label className="form-label">Weekly Holiday</label>
                                <RSelect
                                    placeholder="Select Weekly Holiday"
                                    isDisabled={!canAccess('company_edit')}
                                    options={[
                                        { value: 1, label: 'Sunday' },
                                        { value: 2, label: 'Saturday & Sunday' },
                                    ]}
                                    value={formData.holiday}
                                    onChange={(e) => handleWeeklyHolidayChange(e)}
                                />
                                {errors.name && <span className="invalid">{errors.name.message}</span>}
                            </div>
                            <div className="form-group col-md-4">
                                <label className="form-label">Office In (Monday - Friday)</label>
                                <DatePicker
                                    placeholderText='Select Office In'
                                    selected={formData.start}
                                    {...register('start', { required: "Start Time field is required" })}
                                    onChange={(val) => setFormData({ ...formData, start: val })}
                                    showTimeSelect
                                    disabled={!canAccess('company_edit')}
                                    showTimeSelectOnly
                                    timeIntervals={15}
                                    timeCaption="Time"
                                    dateFormat="hh:mm a"
                                    className="form-control date-picker"
                                />
                                {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                            </div>
                            <div className="form-group col-md-4">
                                <label className="form-label">Office Out (Monday - Friday)</label>
                                <DatePicker
                                    placeholderText='Select Office Out'
                                    selected={formData.end}
                                    {...register('end', { required: "End Time field is required" })}
                                    onChange={(val) => setFormData({ ...formData, end: val })}
                                    disabled={!canAccess('company_edit')}
                                    showTimeSelect
                                    showTimeSelectOnly
                                    timeIntervals={15}
                                    timeCaption="Time"
                                    dateFormat="hh:mm a"
                                    className="form-control date-picker"
                                />
                                {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                            </div>
                            {formData?.holiday?.value == 1 && (
                                <Row className='my-3'>
                                    <Col sm="12" md="4">
                                        <div className="form-group">
                                            <label className="form-label">Office In Saturday</label>
                                            <DatePicker
                                                placeholderText='Select Office In Saturday'
                                                selected={formData.satStart}
                                                disabled={!canAccess('company_edit')}
                                                {...register('satStart', { required: "Start Time Saturday field is required" })}
                                                onChange={(val) => setFormData({ ...formData, satStart: val })}
                                                showTimeSelect
                                                showTimeSelectOnly
                                                timeIntervals={15}
                                                timeCaption="Time"
                                                dateFormat="hh:mm a"
                                                className="form-control date-picker"
                                            />
                                            {errors.satStart && <span className="text-danger fs-11px fw-italic">{errors.satStart.message}</span>}
                                        </div>
                                    </Col>
                                    <Col sm="12" md="4">
                                        <div className="form-group">
                                            <label className="form-label">Office Out Saturday</label>
                                            <DatePicker
                                                placeholderText='Select Office Out'
                                                selected={formData.satEnd}
                                                disabled={!canAccess('company_edit')}
                                                {...register('satEnd', { required: "Office Out Saturday field is required" })}
                                                onChange={(val) => setFormData({ ...formData, satEnd: val })}
                                                showTimeSelect
                                                showTimeSelectOnly
                                                timeIntervals={15}
                                                timeCaption="Time"
                                                dateFormat="hh:mm a"
                                                className="form-control date-picker"
                                            />
                                            {errors.satEnd && <span className="text-danger fs-11px fw-italic">{errors.satEnd.message}</span>}
                                        </div>
                                    </Col>
                                    <Col sm="12" md="4">
                                        <div className="form-group">
                                            <label className="form-label">Start Overtime Saturday after</label>
                                            <DatePicker
                                                placeholderText='Select Overtime After'
                                                selected={formData.satOvertime}
                                                disabled={!canAccess('company_edit')}
                                                {...register('satOvertime', { required: "Start Overtime Saturday field is required" })}
                                                onChange={(val) => setFormData({ ...formData, satOvertime: val })}
                                                showTimeSelect
                                                showTimeSelectOnly
                                                timeIntervals={15}
                                                timeCaption="Time"
                                                dateFormat="hh:mm a"
                                                className="form-control date-picker"
                                            />
                                            {errors.satOvertime && <span className="text-danger fs-11px fw-italic">{errors.satOvertime.message}</span>}
                                        </div>
                                    </Col>
                                </Row>
                            )}
                            <div className="form-group col-md-4">
                                <label className="form-label">Start Overtime after</label>
                                <DatePicker
                                    placeholderText='Select Overtime After'
                                    selected={formData.overtime}
                                    disabled={!canAccess('company_edit')}
                                    {...register('overtime', { required: "Overtime field is required" })}
                                    onChange={(val) => setFormData({ ...formData, start: val })}
                                    showTimeSelect
                                    showTimeSelectOnly
                                    timeIntervals={15}
                                    timeCaption="Time"
                                    dateFormat="hh:mm a"
                                    className="form-control date-picker"
                                />
                                {errors.overtime && <span className="text-danger fs-11px fw-italic">{errors.overtime.message}</span>}
                            </div>
                        </Col>
                    </Row>
                    {canAccess('company_edit') && (
                        <Block className="mt-3">
                            <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                                {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                            </Button>
                        </Block>
                    )}
                </Form>
            </Block>


        </React.Fragment>
    )
}