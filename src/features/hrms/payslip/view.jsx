import React from "react";

import { Spinner } from "reactstrap";
import { toast, ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

import Head from "@layout/head/Head";
import { formatNumber } from "@utils/Utils";
import Content from "@layout/content/Content";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, Col, Icon, Row } from "@components/Component";

import useAccess from "../../../utils/access";
import { usePayslipDetailQuery } from "./payslipApi";
import Logo from '../../../assets/images/logo/logo_ugbm_wide.png';

import './index.css';

const PayslipDetail = () => {
	const title = "Payslip Detail";
	const navigate = useNavigate();
	const location = useLocation();
	const { canAccess } = useAccess();

	const { id, salaryCompanyId } = location.state;

	const { data: payslip, isFetching } = usePayslipDetailQuery(id);

	const copyToClipboard = () => {
		const text = `${import.meta.env.VITE_PUBLIC_URL}/payslip/${payslip.salary_id_md5}`;
		navigator.clipboard.writeText(text).then(() => {
			toast.success("Text copied to clipboard!", {
				position: "top-right",
				autoClose: true,
				style: { marginTop: '50px' },
				delay: 700,
				hideProgressBar: true,
				closeOnClick: true,
				pauseOnHover: false,
				draggable: true,
				progress: false,
				closeButton: (
					<span className="btn-trigger toast-close-button" role="button">
						<Icon name="cross"></Icon>
					</span>
				),
			});
		}).catch(err => {
			console.error('Failed to copy: ', err);
		});
	};

	return (
		<>
			<Head title={title} />
			{
				isFetching ? (
					<div className="d-flex justify-content-center my-5">
						<Spinner color="dark"></Spinner>
					</div>
				) : (
					<Content>
						<BlockHead size="sm">
							<BlockBetween>
								<BlockHeadContent>
									<BlockTitle page>{title}</BlockTitle>
								</BlockHeadContent>
								<BlockHeadContent>
									<Button color="light" outline className="bg-white d-none d-sm-inline-flex" onClick={() => navigate(-1)}>
										<Icon name="arrow-left"></Icon>
										<span>Back</span>
									</Button>
									{payslip.salary_published == 1 && (
										<Button color="primary" outline className="bg-white d-none d-sm-inline-flex ms-2" onClick={() => copyToClipboard()}>
											<Icon name="clipboard" />
											<span>Copy Extenal Link</span>
										</Button>
									)}
								</BlockHeadContent>
							</BlockBetween>
						</BlockHead>

						<Block>
							<div className="invoice">
								<div className="invoice-wrap">
									<Row className="justify-content-center">
										<Col size="12" className="text-center">
											<img src={Logo} width={250} />
										</Col>
									</Row>

									<Row className="justify-content-between mt-5">
										<Col size="6">
											<span className="fw-bold">PT Usaha Gunabhakti Mandiri</span>
										</Col>
										<Col size="6" className="text-end">
											<span className="fw-bold ">Slip Gaji</span>
										</Col>
									</Row>
									<div className="divider-custom my-1"></div>
									<Row className="justify-content-between ">
										<Col md="6">
											<span className="">Wisma Staco Jl. Casablanca Kav. 18 Jakarta 12950</span>
										</Col>
										<Col md="6" className="text-end">
											<span className="fw-bold ">{payslip?.salary_periode}</span>
										</Col>
									</Row>

									<Row className="mt-5">
										<Col md="6" sm="12" className="d-flex flex-row">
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
										<Col md="6" sm="12" className="d-flex flex-row">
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
									<Row className="mt-5 mb-5">
										<Col size="6">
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
										<Col size="6">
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
									<div className="pt-4">
										<div>
											<h5>GAJI BERSIH Rp. {formatNumber(payslip.salary_total)}</h5>
										</div>
										<div className="nk-notes ff-italic fs-12px text-soft">
											Slip gaji ini dibuat otomatis oleh sistem UGBM dan tersedia disetiap akun pegawai UGBM
										</div>
									</div>
								</div>
							</div>
						</Block>
					</Content>
				)
			}
			<ToastContainer />
		</>
	);
};
export default PayslipDetail;
