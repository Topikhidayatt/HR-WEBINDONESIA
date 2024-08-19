import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import useAccess from "../../../../../../utils/access";
import { Block, BlockBetween, BlockHead, BlockTitle, Icon, RSelect } from "../../../../../../components/Component";
import { useCompanyManagementFeeUpdateMutation, useCompanyManagementFeeViewQuery } from "./companyManagementFeeApi";

const CompanyManagementDefault = ({ id }) => {
    const { canAccess } = useAccess();

    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        fee: '',
        source: '',
        tax: '',
    });

    const [updateCompanyManagementFeeApi] = useCompanyManagementFeeUpdateMutation();
    const { data: company } = useCompanyManagementFeeViewQuery(id);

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
                fee: company.company_management_fee,
                source: { label: company.company_fee_source_text, value: company.company_fee_source },
                tax: company.company_tax_status == 1,
            })
        }
    }, [company])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateCompanyManagementFeeApi({
                id,
                body: {
                    fee: submitData.fee,
                    source: submitData.source.value,
                    tax: submitData.tax,
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Management Fee has been updated',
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
                            <BlockTitle tag="h5">Management Fee</BlockTitle>
                            <p>Manage management package, pph21 settings for payroll settings company</p>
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
                                    <label className="form-label">Management Fee <sup className="text-danger fw-italic">*</sup></label>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            disabled={!canAccess('company_edit')}
                                            {...register('fee', { required: "fee field is required" })}
                                            value={formData.fee}
                                            placeholder="Enter Management Fee"
                                            onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                                            className="form-control"
                                        />
                                        <div className="input-group-append">
                                            <span className="input-group-text" id="basic-addon4">
                                                %
                                            </span>
                                        </div>
                                    </div>

                                    {errors.fee && <span className="text-danger fs-11px fw-italic">{errors.fee.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Fee Source <sup className="text-danger fw-italic">*</sup></label>
                                    <RSelect
                                        value={formData.source}
                                        isDisabled={!canAccess('company_edit')}
                                        options={[
                                            { label: 'Basic Salary', value: 1 },
                                            { label: 'Wage', value: 2 },
                                            { label: 'Total Invoice', value: 3 },
                                        ]}
                                        placeholder="Select Fee Source"
                                        {...register('source', { required: "Fee Source field is required" })}
                                        onChange={(val) => setFormData({ ...formData, source: val })}
                                    />
                                    {errors.source && <span className="text-danger fs-11px fw-italic">{errors.source.message}</span>}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-3">
                            <Col size="6">
                                <div className="preview-block">
                                    <div className="custom-control  custom-checkbox">
                                        <input
                                            type="checkbox"
                                            onChange={(event) => setFormData({ ...formData, tax: event.target.checked })}
                                            className="custom-control-input"
                                            checked={formData.tax}
                                            disabled={!canAccess('company_edit')}
                                            id="tax"
                                        />
                                        <label className="custom-control-label" htmlFor="tax">
                                            Gross Up (PPh 21 Include)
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


export default CompanyManagementDefault;