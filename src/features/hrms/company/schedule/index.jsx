import React, { useState, useEffect, forwardRef } from 'react';
import { Form, Row, Col } from "reactstrap";
import {
    Block,
    BlockHead,
    BlockTitle,
    Button,
    BlockBetween,
    RSelect
} from "../../../../components/Component";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";

const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
    <div onClick={onClick} ref={ref}>
      <div className="form-icon form-icon-left">
        <Icon name="calendar"></Icon>
      </div>
      <input className="form-control date-picker" type="text" value={value} onChange={onChange} />
    </div>
  ));

export default function ScheduleTab() {

    const { reset, register, handleSubmit, formState: { errors } } = useForm();
    const holidayList = [
        {
            value: 1,
            label: 'Saturday & Sunday'
        },
        {
            value: 2,
            label: 'Sunday'
        }
    ];
    const [formData, setFormData] = useState({
        name: '',
        holiday: ''
    });

    useEffect(() => {
        reset(formData)
    }, [formData]);
  

    const onSubmit = (val) => {
        console.log(val)
    }

  return (
    <React.Fragment>
        <BlockBetween>
            <BlockHead>
                <BlockTitle tag="h5">Schedule Setting</BlockTitle>
                <p>Manage employee schedule setting of current company.</p>
            </BlockHead>          
        </BlockBetween>
        <Block className="mt-4">
        <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
                <Col sm="12" md="3">
                    <div className="form-group">
                        <label className="form-label">Weekly Holiday</label>
                        <RSelect options={holidayList} value={formData.holiday} isMulti onChange={(e) => setFormData({ ...formData, holiday: e })} />
                        {errors.name && <span className="invalid">{errors.name.message}</span>}
                    </div>
                </Col>
                <Col sm="12" md="3">
                    <div className="form-group">
                        <label className="form-label">Office-In</label>
                        <DatePicker
                            selected={formData.start}
                            {...register('start', { required: "Start Time field is required" })}
                            onChange={(val) => setFormData({ ...formData, start: val })}
                            showTimeSelect
                            showTimeSelectOnly
                            timeIntervals={15}
                            timeCaption="Time"
                            dateFormat="h:mm aa"
                            className="form-control date-picker"
                        />
                        {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                    </div>
                </Col>
                <Col sm="12" md="3">
                    <div className="form-group">
                        <label className="form-label">Office-Out</label>
                        <DatePicker
                            selected={formData.start}
                            {...register('start', { required: "Start Time field is required" })}
                            onChange={(val) => setFormData({ ...formData, start: val })}
                            showTimeSelect
                            showTimeSelectOnly
                            timeIntervals={15}
                            timeCaption="Time"
                            dateFormat="h:mm aa"
                            className="form-control date-picker"
                        />
                        {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                    </div>
                </Col>
                <Col sm="12" md="3">
                    <div className="form-group">
                        <label className="form-label">Start Overtime after</label>
                        <DatePicker
                            selected={formData.start}
                            {...register('start', { required: "Start Time field is required" })}
                            onChange={(val) => setFormData({ ...formData, start: val })}
                            showTimeSelect
                            showTimeSelectOnly
                            timeIntervals={15}
                            timeCaption="Time"
                            dateFormat="h:mm aa"
                            className="form-control date-picker"
                        />
                        {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                    </div>
                </Col>
            </Row>
            <Block className="mt-3">
            <Button color="primary" size="md" type="submit">
                Save Setting
            </Button>
            </Block>
        </Form>
        </Block>

       
    </React.Fragment>
  )
}