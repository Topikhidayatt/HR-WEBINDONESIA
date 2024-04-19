import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { Button, Card, CardBody, Col, Form, Row, Spinner, UncontrolledAlert } from "reactstrap";

import { useCompanyTaxUpdateMutation, useCompanyTaxViewQuery } from "./companyTaxApi";
import { Block, BlockBetween, BlockHead, BlockTitle, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "../../../../../components/Component";
import { useCompanyTaxesQuery } from "../../companyApi";
import { formatNumber } from "../../../../../utils/Utils";

const CompanyOvertime = ({ id }) => {
    const [alert, setAlert] = useState({ type: '', message: '', open: false });
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [formData, setFormData] = useState({
        bpjsKes: '',
        bpjsP: '',
        jabatan: '',
        grossUp: 0,
    });
    const [activePage, setActivePage] = useState("A");

    const [updateOvertimeApi] = useCompanyTaxUpdateMutation();
    const { data: tax } = useCompanyTaxViewQuery(id);
    const { data: taxes, isFetching, refetch } = useCompanyTaxesQuery(activePage);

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
        if (tax) {
            setFormData({
                bpjsKes: tax.max_bpjs_kes,
                bpjsP: tax.max_jp,
                jabatan: tax.max_bjabatan,
                grossUp: tax.company_grossup,
            })
        }
    }, [tax])

    const handleCreate = async (submitData) => {
        try {
            setIsLoadingData(true);
            await updateOvertimeApi({
                id,
                body: {
                    bpjsKes: submitData.bpjsKes,
                    bpjsP: submitData.bpjsP,
                    jabatan: submitData.jabatan,
                    grossUp: submitData.grossUp,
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
        <>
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
                        <Form className="mt-3 row" onSubmit={handleSubmit(handleCreate)}>
                            <div className="form-group col-6">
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
                            <div className="form-group col-md-6">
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
                            <div className="form-group col-md-6">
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

                            <Col size="6">
                                <div className="preview-block">
                                    <div className="custom-control  custom-checkbox">
                                        <input type="checkbox"
                                            onChange={(event) => setFormData({ ...formData, grossUp: event.target.checked })}
                                            className="custom-control-input"
                                            checked={formData.grossUp}
                                            id="grossup"
                                        />
                                        <label className="custom-control-label" style={{ marginTop: '35px' }} htmlFor="grossup">
                                            Gross Up Tax
                                        </label>
                                    </div>
                                </div>
                            </Col>
                            <div className="form-group">
                                <Button color="primary" size="md" type="submit" disabled={isLoadingData}>
                                    {isLoadingData ? <Spinner color="light" size={"sm"} /> : "Submit"}
                                </Button>
                            </div>
                        </Form>
                    </Block>
                </CardBody>
            </Card>

            <DataTable className="card-stretch mt-3">
                <div className="card-inner position-relative card-tools-toggle">
                    <div className="card-title-group">
                        <div className="card-title">
                            <h5 className='my-0'>Pph21 Default Tariff</h5>
                        </div>
                        <div className="card-tools">
                            <div className="border rounded" style={{ padding: '5px' }}>
                                <Button className="btn-sm" color={activePage == 'A' ? 'light' : ''} onClick={() => setActivePage('A')}>Ter A</Button>
                                <Button className="btn-sm" color={activePage == 'B' ? 'light' : ''} onClick={() => setActivePage('B')}>Ter B</Button>
                                <Button className="btn-sm" color={activePage == 'C' ? 'light' : ''} onClick={() => setActivePage('C')}>Ter C</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <DataTableBody compact>
                    <DataTableHead className="nk-tb-item nk-tb-head">
                        <DataTableRow>
                            <span className="sub-text">Minimum Value</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Maximum Value</span>
                        </DataTableRow>
                        <DataTableRow>
                            <span className="sub-text">Percent</span>
                        </DataTableRow>
                    </DataTableHead>
                    {taxes?.map((item, idx) => {
                        return (
                            <DataTableItem key={idx}>
                                <DataTableRow>
                                    <span className='tb-lead'>Rp. {formatNumber(item.earning_min)}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='tb-lead'>Rp. {formatNumber(item.earning_max)}</span>
                                </DataTableRow>
                                <DataTableRow>
                                    <span className='tb-lead'>{item.percent}%</span>
                                </DataTableRow>
                            </DataTableItem>
                        );
                    })}
                </DataTableBody>
                <div className="card-inner py-2">
                    <div className="text-center">
                        {isFetching && <Spinner />}
                        {(!isFetching && taxes?.length == 0) && <span className="text-silent">No taxes found</span>}
                    </div>
                </div>
            </DataTable>
        </>
    );
}


export default CompanyOvertime;