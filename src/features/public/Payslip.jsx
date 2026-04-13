import React from "react";
import { Spinner } from "reactstrap";
import { useParams } from "react-router-dom";

import { formatNumber } from "@utils/utils";
import { Button, Col, Row } from "@components/Component";

import Logo from '../../assets/images/logo/logo_ugbm_wide.png';
import { usePayslipViewQuery } from "./publicApi";
import { usePDF } from 'react-to-pdf';

import './index.css'

const Payslip = () => {
    const { id } = useParams();
    const { toPDF, targetRef } = usePDF({
        filename: 'Payslip.pdf',
        page: {
            format: 'A4',
            margin: {
                top: 10,
                bottom: 15,
                left: 0,
                right: 0,
            }
        }
    });

    const { data: payslip, isFetching } = usePayslipViewQuery(id);

    return (
        <div id="public-payslip">
            {isFetching ? (
                <div className="d-flex justify-content-center my-5">
                    <Spinner color="dark"></Spinner>
                </div>
            ) : (
                <div>
                    <div className="invoice" id="invoice">
                        <div className="invoice-wrap" ref={targetRef}>
                            <Row className="justify-content-center">
                                <Col size="12" className="text-center logo-ugbm">
                                    <img src="https://is3.cloudhost.id/hrmsfiles/dummy/marshr-small.png" width={250} />
                                </Col>
                            </Row>
                            <Row className="justify-content-between mt-5">
                                <Col size="6">
                                    <span className="fw-bold">PT Staffly International</span>
                                </Col>
                                <Col size="6" className="text-end">
                                    <span className="fw-bold ">Slip Gaji</span>
                                </Col>
                            </Row>
                            <div className="divider-custom my-1"></div>
                            <Row className="justify-content-between ">
                                <Col size="9">
                                    <span className="">Wisma Staco Jl. Casablanca Kav. 18 Jakarta 12950</span>
                                </Col>
                                <Col size="3" className="text-end">
                                    <span className="fw-bold ">{payslip?.salary_periode}</span>
                                </Col>
                            </Row>
                            <Row className="mt-4">
                                <Col md="12" sm="12" className="d-flex flex-row">
                                    <div className="w-200px">
                                        <div>Nama</div>
                                        <div>NIP</div>
                                        <div>Jabatan</div>
                                        <div>Tanggal Masuk</div>
                                    </div>
                                    <div>
                                        <div>: {payslip?.employee_name}</div>
                                        <div>: {payslip?.employee_nip}</div>
                                        <div>: {payslip?.employee_position}</div>
                                        <div>: {payslip?.employee_join}</div>
                                    </div>
                                </Col>
                                <Col md="12" sm="12" className="d-flex flex-row">
                                    <div className="w-200px">
                                        <div>Unit Kerja</div>
                                        <div>Gaji Bulan</div>
                                        <div>No Rekening</div>
                                    </div>
                                    <div>
                                        <div>: {payslip?.branch_name}</div>
                                        <div>: {payslip?.salary_periode}</div>
                                        <div>: {payslip?.employee_bank_num || '-'}</div>
                                    </div>
                                </Col>
                            </Row>

                            <Row className="mt-4 mb-4">
                                <Col md="12" sm="12">
                                    <span className="fw-bold">PENDAPATAN</span>
                                    <div className="divider-custom my-1" />
                                    <Row>
                                        <Col size="6">Gaji Pokok</Col>
                                        <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip?.salary_basic)}</Col>
                                    </Row>
                                    <div className="divider-custom my-1" />

                                    {payslip.company_tax_status == 1 && (
                                        <>
                                            <Row>
                                                <Col size="6">PPh 21</Col>
                                                <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip.salary_tax)}</Col>
                                            </Row>
                                            <div className="divider-custom my-1" />
                                        </>
                                    )}
                                    {payslip.allowance.map((allowance) => (
                                        <>
                                            <Row>
                                                <Col size="6">{allowance.label}</Col>
                                                <Col size="6" className="text-end fw-medium">Rp {formatNumber(allowance.value)}</Col>
                                            </Row>
                                            <div className="divider-custom my-1" />
                                        </>
                                    ))}
                                    <Row>
                                        <Col size="6">Rapel</Col>
                                        <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip.salary_rapel)}</Col>
                                    </Row>
                                    <div className="divider-custom my-1" />
                                    <Row>
                                        <Col size="6">Reimburse</Col>
                                        <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip.salary_reimburse)}</Col>
                                    </Row>
                                    <div className="divider-custom my-1" />
                                    {payslip.overtime.map((overtime) => (
                                        <>
                                            <Row>
                                                <Col size="6">{overtime.label}</Col>
                                                <Col size="6" className="text-end fw-medium">Rp {formatNumber(overtime.value)}</Col>
                                            </Row>
                                            <div className="divider-custom my-1" />
                                        </>
                                    ))}
                                    <Row className="fw-bold">
                                        <Col size="6">Total Pendapatan</Col>
                                        <Col size="6" className="text-end">Rp {formatNumber(payslip.salary_earning)}</Col>
                                    </Row>
                                </Col>

                                <Col md="12" sm="12" className="mt-4">
                                    <span className="fw-bold">POTONGAN</span>
                                    <div className="divider-custom my-1" />
                                    {payslip.deduction.map((deduction) => (
                                        <>
                                            <Row>
                                                <Col size="6">{deduction.label}</Col>
                                                <Col size="6" className="text-end fw-medium">Rp {formatNumber(deduction.value)}</Col>
                                            </Row>
                                            <div className="divider-custom my-1" />
                                        </>
                                    ))}
                                    <Row>
                                        <Col size="6">Potongan Loan</Col>
                                        <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip.salary_loan)}</Col>
                                    </Row>
                                    <div className="divider-custom my-1" />
                                    <Row>
                                        <Col size="6">Potongan Ketidakhadiran</Col>
                                        <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip.salary_absence_deduction)}</Col>
                                    </Row>
                                    <div className="divider-custom my-1" />
                                    <Row>
                                        <Col size="6">PPh 21</Col>
                                        <Col size="6" className="text-end fw-medium">Rp {formatNumber(payslip.salary_tax)}</Col>
                                    </Row>
                                    <div className="divider-custom my-1" />
                                    <Row className="fw-bold">
                                        <Col size="6">Total Potongan</Col>
                                        <Col size="6" className="text-end">Rp {formatNumber(payslip.salary_deduction)}</Col>
                                    </Row>
                                </Col>
                            </Row>
                            <div className="pt-4 pb-5">
                                <div>
                                    <h5>GAJI BERSIH Rp. {formatNumber(payslip.salary_total)}</h5>
                                </div>
                                <div className="nk-notes ff-italic fs-12px text-soft">
                                    Slip gaji ini dibuat otomatis oleh sistem Staffly dan tersedia disetiap akun pegawai Staffly
                                </div>
                            </div>
                        </div>
                    </div>

                    <Button type="button" color="primary" className="btn-lg mt-2 full-width" onClick={() => toPDF()}>
                        <span>Download</span>
                    </Button>
                </div>
            )}
        </div>
    );
};
export default Payslip;
