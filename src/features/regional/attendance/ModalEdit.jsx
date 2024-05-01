import { useEffect, useState } from "react"

import moment from "moment"
import SimpleBar from "simplebar-react"
import { useForm } from "react-hook-form"
import DatePicker from "react-datepicker"
import { Form, Spinner } from "reactstrap"

import { BlockHead } from "@components/Component"

import { useLazyShiftListQuery } from "../schedule/shift/shiftApi"
import { Block, BlockHeadContent, BlockTitle, Button, Col, Icon, Row, RSelect } from "../../../components/Component"

const ModalEdit = ({ open, formData, setFormData, onSubmit, isLoading, date, nextDate }) => {
    const [shifts, setShifts] = useState([]);
    const [getShiftsApi] = useLazyShiftListQuery();

    const getData = async () => {
        try {
            const { data: shifts } = await getShiftsApi();
            setShifts(shifts);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (open) {
            getData();
        }
    }, [open]);

    useEffect(() => {
        reset(formData)
    }, [formData]);

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    return (
        <SimpleBar style={{ width: '520px' }} className={`nk-add-product toggle-slide toggle-slide-right toggle-screen-any ${open ? "content-active" : ""}`}>
            <BlockHead>
                <BlockHeadContent>
                    <BlockTitle tag="h5">Edit Attendance - {date.format('DD MMMM Y')}</BlockTitle>
                </BlockHeadContent>
            </BlockHead>
            <Block>
                <Form className="mt-3" noValidate onSubmit={handleSubmit(onSubmit)}>
                    <Row className="gy-4">
                        <Col md="12">
                            <div className="form-group">
                                <label className="form-label">Employee</label>
                                <div className="form-control-wrap">
                                    <input type="text" className="form-control" value={formData.name} disabled />
                                </div>
                            </div>
                        </Col>
                        <Col md="12">
                            <div className="form-group">
                                <label className="form-label">Shift</label>
                                <div className="form-control-wrap">
                                    <RSelect
                                        placeholder="Select Employee"
                                        value={formData.shift}
                                        {...register('shift', { required: "Shift field is required" })}
                                        options={shifts?.map((shift) => ({ label: `${shift.shift_name} (${moment(shift.shift_start, 'HH:mm:ss').format('HH:mm A')} - ${moment(shift.shift_end, 'HH:mm:ss').format('HH:mm A')})`, value: shift.shift_id, overnight: shift.shift_overnight }))}
                                        onChange={(val) => {
                                            setFormData({ ...formData, shift: val });
                                        }}
                                    />
                                </div>
                                {errors.shift && <span className="text-danger fs-11px fw-italic">{errors.shift.message}</span>}
                            </div>
                        </Col>
                        <Col md="6">
                            <div className="form-group">
                                <label htmlFor="" className="form-label">Clock In</label>
                                <div className="form-control-wrap">
                                    <DatePicker
                                        selected={formData.start}
                                        {...register('start', { required: "Clock In field is required" })}
                                        onChange={(val) => setFormData({ ...formData, start: val })}
                                        showTimeSelect
                                        showTimeSelectOnly
                                        timeIntervals={15}
                                        timeCaption="Time"
                                        dateFormat="h:mm aa"
                                        className="form-control date-picker"
                                    />
                                </div>
                                {errors.start && <span className="text-danger fs-11px fw-italic">{errors.start.message}</span>}
                            </div>
                        </Col>
                        <Col md="6">
                            <div className="form-group">
                                <label htmlFor="" className="form-label">Clock In</label>
                                <div className="form-control-wrap">
                                    <DatePicker
                                        selected={formData.end}
                                        {...register('end', { required: "Clock Out field is required" })}
                                        onChange={(val) => setFormData({ ...formData, end: val })}
                                        showTimeSelect
                                        showTimeSelectOnly
                                        timeIntervals={15}
                                        timeCaption="Time"
                                        dateFormat="h:mm aa"
                                        className="form-control date-picker"
                                    />
                                </div>
                                {errors.end && <span className="text-danger fs-11px fw-italic">{errors.end.message}</span>}
                            </div>
                        </Col>
                        {/* If Overnight / Crossday */}
                        {formData.shift?.overnight == 1 && (
                            <Col md="12">
                                <div className="alert alert-icon alert-primary">
                                    <Icon name="info-fill" /> Clock in at <strong>{date.format('DD MMMM Y')}</strong> &#8594; Clock out at <strong>{nextDate.add(1, 'days').format('DD MMMM Y')}</strong>
                                </div>
                            </Col>
                        )}
                        <Col md="12">
                            <Button color="primary" size="md" type="submit" disabled={isLoading}>
                                {isLoading ? <Spinner color="light" size={"sm"} /> : "Submit"}
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Block>
        </SimpleBar>
    )
}

export default ModalEdit;