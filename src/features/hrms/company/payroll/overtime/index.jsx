import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import useAccess from "../../../../../utils/access";
import { useOvertimeManagementListQuery } from "../../../overtimeManagement/overtimeManagementApi";
import { useCompanyOvertimeUpdateMutation, useCompanyOvertimeViewQuery } from "./companyOvertimeApi";
import { Block, BlockBetween, BlockHead, BlockTitle, Icon, RSelect } from "../../../../../components/Component";

const CompanyOvertime = ({ id }) => {
    const { canAccess } = useAccess();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        overtimeLabel: '',
        overtimeMealLabel: '',
        overtime: '',
        late: false,
        bumlValue: '',
        bumlHours: '',
    });

    const [updateOvertimeApi] = useCompanyOvertimeUpdateMutation();
    const { data: overtimes } = useOvertimeManagementListQuery();
    const { data: overtime } = useCompanyOvertimeViewQuery(id);

    useEffect(() => {
        reset(formData);
    }, [formData]);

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

    useEffect(() => {
        if (overtime) {
            setFormData({
                overtimeLabel: overtime.company_label_overtime,
                overtimeMealLabel: overtime.company_label_meal_overtime,
                overtime: { label: overtime.overtime_name, value: overtime.overtime_id },
                late: overtime.company_late_deduction == 1,
                bumlValue: overtime.company_buml_value,
                bumlHours: overtime.company_buml_hours
            })
        }
    }, [overtime])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateOvertimeApi({
                id,
                body: {
                    ovtName: submitData.overtimeLabel,
                    ovtMealName: submitData.overtimeMealLabel,
                    value: submitData.bumlValue,
                    hours: submitData.bumlHours,
                    overtime: submitData.overtime.value,
                    late: submitData.late
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Overtime has been updated',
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

    const { reset, register, handleSubmit, formState: { errors } } = useForm();

    return (
        <Card className="card-bordered p-1">
            <CardBody>
                <Block>
                    <BlockBetween>
                        <BlockHead>
                            <BlockTitle tag="h5">Overtime</BlockTitle>
                            <p>Manage overtime management for payroll settings company</p>
                        </BlockHead>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                    <Form className="row mt-3" onSubmit={handleSubmit(handleCreate)}>
                        <Row>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Overtime Label</label>
                                    <input
                                        type="text"
                                        disabled={!canAccess('company_edit')}
                                        {...register('overtimeLabel', { required: "Overtime Label field is required" })}
                                        value={formData.overtimeLabel}
                                        placeholder="Enter Overtime Label"
                                        onChange={(e) => setFormData({ ...formData, overtimeLabel: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.overtimeLabel && <span className="text-danger fs-11px fw-italic">{errors.overtimeLabel.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Overtime <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.overtime}
                                        isDisabled={!canAccess('company_edit')}
                                        options={overtimes?.map((overtime) => ({ label: overtime.overtime_name, value: overtime.overtime_id }))}
                                        placeholder="Select Overtime"
                                        {...register('overtime', { required: "Overtime field is required" })}
                                        onChange={(val) => setFormData({ ...formData, overtime: val })}
                                    />
                                    {errors.overtime && <span className="text-danger fs-11px fw-italic">{errors.overtime.message}</span>}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-3">
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Overtime Meal Label</label>
                                    <input
                                        type="text"
                                        disabled={!canAccess('company_edit')}
                                        {...register('overtimeMealLabel', { required: "Overtime Meal Label field is required" })}
                                        value={formData.overtimeMealLabel}
                                        placeholder="Enter Overtime Meal Label"
                                        onChange={(e) => setFormData({ ...formData, overtimeMealLabel: e.target.value })}
                                        className="form-control"
                                    />
                                    {errors.overtimeMealLabel && <span className="text-danger fs-11px fw-italic">{errors.overtimeMealLabel.message}</span>}
                                </div>
                            </Col>
                            <Col md="3">
                                <div className="form-control-wrap">
                                    <label className="form-label">Overtime Meal Value</label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            disabled={!canAccess('company_edit')}
                                            {...register('bumlValue', { required: "Overtime Meal Value field is required" })}
                                            value={formData.bumlValue}
                                            placeholder="Enter Overtime Meal Value"
                                            onChange={(e) => setFormData({ ...formData, bumlValue: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.bumlValue && <span className="text-danger fs-11px fw-italic">{errors.bumlValue.message}</span>}
                                </div>
                            </Col>
                            <Col className="col-3">
                                <div className="form-control-wrap">
                                    <label className="form-label">Overtime Meal Value</label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                {'>='}
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            disabled={!canAccess('company_edit')}
                                            {...register('bumlHours', { required: "Overtime Meal Hours field is required" })}
                                            value={formData.bumlHours}
                                            placeholder="Enter Overtime Meal Hours"
                                            onChange={(e) => setFormData({ ...formData, bumlHours: e.target.value })}
                                            className="form-control"
                                        />
                                        <div className="input-group-append">
                                            <span className="input-group-text" id="basic-addon4">
                                                Hours
                                            </span>
                                        </div>
                                    </div>
                                    {errors.bumlHours && <span className="text-danger fs-11px fw-italic">{errors.bumlHours.message}</span>}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-3">
                            <Col sm="12" md="12">
                                <div className="preview-block">
                                    <div className="custom-control  custom-checkbox">
                                        <input type="checkbox"
                                            disabled={!canAccess('company_edit')}
                                            onChange={(event) => setFormData({ ...formData, late: event.target.checked })}
                                            className="custom-control-input"
                                            checked={formData.late}
                                            id="late"
                                        />
                                        <label className="custom-control-label" htmlFor="late">
                                            Total late in attendance as overtime deduction
                                        </label>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                        {canAccess('company_edit') && (
                            <Row className="mt-3">
                                <Col size="12">
                                    <ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
                                        <li>
                                            <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                                                {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                            </Button>
                                        </li>
                                    </ul>
                                </Col>
                            </Row>
                        )}
                    </Form>
                </Block>
            </CardBody>

        </Card>
    );
}


export default CompanyOvertime;