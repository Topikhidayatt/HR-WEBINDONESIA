import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import { Block, BlockBetween, BlockHead, BlockTitle, Icon } from "../../../../../../components/Component";
import { useCompanyAbsenceDeductionUpdateMutation, useCompanyAbsenceDeductionViewQuery } from "./companyAbsenceDeductionApi";

const CompanyManagementDefault = ({ id }) => {
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        value: '',
        deduction: '',
        invoice: ''
    });

    const [updateCompanyManagementFeeApi] = useCompanyAbsenceDeductionUpdateMutation();
    const { data: company } = useCompanyAbsenceDeductionViewQuery(id);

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
        if (company) {
            setFormData({
                value: company.company_absence_deduction_value,
                deduction: company.company_absence_deduction == 1,
                invoice: company.company_absence_deduction_invoice == 1
            })
        }
    }, [company])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateCompanyManagementFeeApi({
                id,
                body: {
                    value: submitData.value,
                    deduction: submitData.deduction,
                    invoice: submitData.invoice
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Absence Deduction has been Updated',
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
                            <BlockTitle tag="h5">Absence Deduction</BlockTitle>
                            <p>Absent Deduction settings for payroll settings company</p>
                        </BlockHead>
                    </BlockBetween>
                    {alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
                        <Icon name="check-circle" />
                        {alert.message}
                    </UncontrolledAlert>}
                    <Form className="row mt-3" onSubmit={handleSubmit(handleCreate)}>
                        <Row>
                            <Col md="5">
                                <div className="form-group">
                                    <label className="form-label">Absence Deduction <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            {...register('value', { required: "Absence Deduction field is required" })}
                                            value={formData.value}
                                            placeholder="Enter Absence Deduction"
                                            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.value && <span className="text-danger fs-11px fw-italic">{errors.value.message}</span>}
                                </div>
                            </Col>
                            <Col sm="4" md="4">
                                <div className="preview-block">
                                    <div className="custom-control custom-checkbox" style={{ marginTop: '35px' }}>
                                        <input type="checkbox"
                                            onChange={(event) => setFormData({ ...formData, deduction: event.target.checked })}
                                            className="custom-control-input"
                                            checked={formData.deduction}
                                            id="deduction"
                                        />
                                        <label className="custom-control-label" htmlFor="deduction">
                                            Employee Absence Deduction (Per Day)
                                        </label>
                                    </div>
                                </div>
                            </Col>
                            <Col sm="3" md="3">
                                <div className="preview-block">
                                    <div className="custom-control custom-checkbox" style={{ marginTop: '35px' }}>
                                        <input type="checkbox"
                                            onChange={(event) => setFormData({ ...formData, invoice: event.target.checked })}
                                            className="custom-control-input"
                                            checked={formData.invoice}
                                            id="invoice"
                                        />
                                        <label className="custom-control-label" htmlFor="invoice">
                                            Add To Prainvoice
                                        </label>
                                    </div>
                                </div>
                            </Col>
                        </Row>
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
                    </Form>
                </Block>
            </CardBody>
        </Card>
    );
}


export default CompanyManagementDefault;