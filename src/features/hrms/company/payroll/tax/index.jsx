import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import { useCompanyTaxUpdateMutation, useCompanyTaxViewQuery } from "./companyTaxApi";
import { Block, BlockBetween, BlockHead, BlockTitle, Icon } from "../../../../../components/Component";

const CompanyOvertime = ({ id }) => {
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        bpjsKes: '',
        bpjsP: '',
        jabatan: '',
    });

    const [updateOvertimeApi] = useCompanyTaxUpdateMutation();
    const { data: overtime } = useCompanyTaxViewQuery(id);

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
                bpjsKes: overtime.max_bpjs_kes,
                bpjsP: overtime.max_jp,
                jabatan: overtime.max_bjabatan,
            })
        }
    }, [overtime])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateOvertimeApi({
                id,
                body: {
                    bpjsKes: submitData.bpjsKes,
                    bpjsP: submitData.bpjsP,
                    jabatan: submitData.jabatan,
                }
            }).unwrap();

            setAlert({
                open: true,
                message: 'Tax Setting has been updated',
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
                            <BlockTitle tag="h5">Tax Setting</BlockTitle>
                            <p>Manage tax maximum value for payroll settings company</p>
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
                                    <label className="form-label">BPJS Kesehatan</label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            {...register('bpjsKes', { required: "BPJS Kesehatan field is required" })}
                                            value={formData.bpjsKes}
                                            placeholder="Enter BPJS Kesehatan"
                                            onChange={(e) => setFormData({ ...formData, bpjsKes: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.bpjsKes && <span className="text-danger fs-11px fw-italic">{errors.bpjsKes.message}</span>}
                                </div>
                            </Col>
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">BPJS Pensiun</label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            {...register('bpjsP', { required: "BPJS Pensiun field is required" })}
                                            value={formData.bpjsP}
                                            placeholder="Enter BPJS Pensiun"
                                            onChange={(e) => setFormData({ ...formData, bpjsP: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.bpjsP && <span className="text-danger fs-11px fw-italic">{errors.bpjsP.message}</span>}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mt-3">
                            <Col md="6">
                                <div className="form-group">
                                    <label className="form-label">Biaya Jabatan</label>
                                    <div className="input-group">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon4">
                                                Rp.
                                            </span>
                                        </div>
                                        <input
                                            type="text"
                                            {...register('jabatan', { required: "Biaya Jabatan field is required" })}
                                            value={formData.jabatan}
                                            placeholder="Enter Biaya Jabatan"
                                            onChange={(e) => setFormData({ ...formData, jabatan: e.target.value })}
                                            className="form-control"
                                        />
                                    </div>
                                    {errors.jabatan && <span className="text-danger fs-11px fw-italic">{errors.jabatan.message}</span>}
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


export default CompanyOvertime;