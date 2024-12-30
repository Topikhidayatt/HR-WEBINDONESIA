import React, { useEffect, useState } from "react";

import moment from "moment";
import download from "downloadjs";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ColumnList from "./ColumnList";
import { payrollCols } from "./columns";
import CreateReport from "./CreateReport";
import Head from "../../../../layout/head/Head";
import { findUpper, formatNumber } from "../../../../utils/utils";
import Content from "../../../../layout/content/Content";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useReportPayrollExportMutation, useReportTaxPieceMutation, useReportPayrollExportBankFormatMutation } from "./reportTaxPieceApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, UserAvatar, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent } from "../../../../components/Component";

import "./index.css";

const TaxPieceReport = () => {
	const title = 'Tax Piece Report';

	const [payrolls, setPayrolls] = useState({});
	const [isReportSend, setIsReportSend] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ add: false, columns: false });
	const [columns, setColumns] = useState(JSON.parse(JSON.stringify(payrollCols)))
	const [formData, setFormData] = useState({
		periode: new Date(),
		company: null,
		group: null,
		bank: null,
		branch: [],
		position: [],
		employee: [],
	});

	const [exportReportPayrollApi] = useReportPayrollExportMutation();
	const [exportReportBankFormatApi] = useReportPayrollExportBankFormatMutation();
	const [reportPayrollApi] = useReportTaxPieceMutation();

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
		if (payrolls?.totalData > 0) {
			onFilterApplied();
		}
	}, [currentPage]);

	// toggle function to view product details
	const toggle = (type) => {
		setView({
			columns: type === "columns" ? true : false,
			add: type === "add" ? true : false,
		});
	};

	const onFilterApplied = async () => {
		try {
			setIsLoadingData(true);

			const body = {
				periode: moment(formData.periode).format('Y'),
				company: formData.company.value,
				columns: columns.filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
			};

			if (formData.group != null) {
				body.group = formData.group.value;
			}

			if (formData.branch.length > 0) {
				body.branch = formData?.branch?.map((item) => item?.value) || null;
			}

			if (formData.position.length > 0) {
				body.position = formData?.position?.map((item) => item?.value) || null;
			}

			if (formData.employee.length > 0) {
				body.employee = formData?.employee?.map((item) => item?.value) || null;
			}

			const { data: praInvoices } = await reportPayrollApi({
				filters: {
					page: currentPage,
					limit: 10,
				},
				body,
			}).unwrap();

			setPayrolls(praInvoices)
			setIsReportSend(true);
		} catch (err) {
			setAlert({
				open: true,
				message: err?.data?.message ?? err.message,
				type: 'danger',
			})
			setIsReportSend(false);
		} finally {
			if (view.add || view.columns) {
				toggle();
			}
			setIsLoadingData(false);
		}
	};

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			const body = {
				periode: moment(formData.periode).format('Y-MM-01'),
				company: formData.company.value,
				columns: columns.filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
			};

			if (formData.group != null) {
				body.group = formData.group.value;
			}

			if (formData.branch.length > 0) {
				body.branch = formData?.branch?.map((item) => item?.value) || null;
			}

			if (formData.position.length > 0) {
				body.position = formData?.position?.map((item) => item?.value) || null;
			}

			if (formData.employee.length > 0) {
				body.employee = formData?.employee?.map((item) => item?.value) || null;
			}

			if (formData.bank != null) {
				body.bank = formData.bank.value;
			}

			if (type == 'excel') {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'excel'
				});
				download(data, 'payroll-report.xlsx');
			} else {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'csv'
				});
				download(data, 'payroll-report.csv');
			}

		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setIsLoadingExport(false);
		}
	}

	const handleExportBankFormat = async (type) => {
		setIsLoadingExport(true);
		try {
			const body = {
				periode: moment(formData.periode).format('Y-MM-01'),
				company: formData.company.value,
				columns: columns.filter((item) => item?.checked == true).map((item) => ({ label: item.label, field: item.field }))
			};

			if (formData.group != null) {
				body.group = formData.group.value;
			}

			if (formData.branch.length > 0) {
				body.branch = formData?.branch?.map((item) => item?.value) || null;
			}

			if (formData.position.length > 0) {
				body.position = formData?.position?.map((item) => item?.value) || null;
			}

			if (formData.employee.length > 0) {
				body.employee = formData?.employee?.map((item) => item?.value) || null;
			}

			if (formData.bank != null) {
				body.bank = formData.bank.value;
			}

			if (type == 'excel') {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'excel'
				});
				download(data, 'payroll-report-bank-format.xlsx');
			} else {
				const { data } = await exportReportBankFormatApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
					type: 'csv'
				});
				download(data, 'payroll-report-bank-format.csv');
			}
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setIsLoadingExport(false);
		}
	}

	const onLimitChange = async (value) => {
		setItemPerPage(value);
	}

	const onPageChange = async (pageNumber) => {
		setCurrentPage(pageNumber);
	};

	const resetFilter = () => {
		setIsReportSend(false);
		setFormData({
			periode: new Date(),
			company: null,
			group: null,
			bank: null,
			branch: [],
			position: [],
			employee: [],
		});
	}

	return (
		<React.Fragment>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							{isReportSend && (
								<ul className="nk-block-tools g-3">
									<li className="nk-block-tools-opt">
										<Button color="danger" className="btn-text" onClick={() => resetFilter()}>
											Reset Report
										</Button>
									</li>
								</ul>
							)}
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && (
						<UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>
					)}
				</BlockHead>

				<Block>
					{isReportSend ? (
						<>
							<div className="card-stretch">
								<div className="card card-bordered border-bottom-0">
									<div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
										<div className="card-title-group mx-1">
											<div className="card-tools">
												<ul className="nk-block-tools g-3">
													<li>
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="btn btn-sm btn-success" disabled={isLoadingExport}>
																{isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
															</DropdownToggle>
															<DropdownMenu className="dropdown-menu">
																<ul className="link-check">
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#dropdownitem"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleExport('excel');
																			}}
																		>
																			Export to Excel
																		</DropdownItem>
																	</li>
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#dropdownitem"
																			onClick={(ev) => {
																				ev.preventDefault();
																				handleExport('csv');
																			}}
																		>
																			Export to CSV
																		</DropdownItem>
																	</li>
																	{formData.bank != null && (
																		<>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						handleExportBankFormat('excel');
																					}}
																				>
																					Export to {formData.bank.label} Format Excel
																				</DropdownItem>
																			</li>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#dropdownitem"
																					onClick={(ev) => {
																						ev.preventDefault();
																						handleExportBankFormat('csv');
																					}}
																				>
																					Export to {formData.bank.label} Format CSV
																				</DropdownItem>
																			</li>
																		</>
																	)}
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</li>
												</ul>
											</div>
											<div className="card-tools">
												<Button className="btn-light btn-sm me-2" onClick={() => toggle('columns')}>Columns</Button>
												<Button className="btn-primary btn-sm" onClick={() => toggle('add')}>Filter</Button>
											</div>
										</div>
									</div>
								</div>
								<DataTable className="table-report-payroll mt-0">
									<DataTableBody compact>
										<DataTableHead>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Employee</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Masa Pajak</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Tahun Pajak</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Pembetulan</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Nomor Bukti Potong</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Masa Perolehan Awal</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Masa Perolehan Akhir</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">NPWP</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">NIK</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Nama</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Alamat</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jenis Kelamin</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Status PTKP</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jumlah Tanggungan</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jabatan</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">WP Luar Negeri</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Kode Negara</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Kode Pajak</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Gaji</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Tunjangan Pph</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Tunjangan lainnya, Lembur, Rapel dll</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Honorium dan imbalan</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Premi Asuransi</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Penerimaan Lainnya</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Tantiem, Bonus, Gratifikasi</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jumlah Penghasilan Bruto</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Biaya Jabatan</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Iuran Pensiun Pegawai</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jumlah Pengurangan Neto</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jumlah Penghasilan Neto</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Penghasilan Neto Sebelumnya</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Jumlah Penghasil Neto Untuk Pph21</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">PTKP</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">PKP Setahun</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Pph21 Setahun</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Pph21 Telah Di Potong Masa Sebelumnya</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Pph21 Terhutang</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Pph21 dan Pph Pasal 26 Yang Telah Di Potong</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Status Pindah</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">NPWP Pemotong</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Nama Pemotong</span>
											</DataTableRow>
											<DataTableRow>
												<span className="text-black fw-bold no-wrap">Tanggal Bukti Pemotong</span>
											</DataTableRow>

										</DataTableHead>
										{/*Head*/}
										{!isLoadingData && payrolls?.values?.map((row, id) => {
											return (
												<>
													<DataTableItem key={id}>
														<DataTableRow>
															<div className="user-card">
																<UserAvatar
																	theme={'primary'}
																	className="sq"
																	text={findUpper(row.employee_name)}
																	image={row.employee_image}
																/>
																<div className="user-name">
																	<span className="tb-lead">{row.employee_name}</span>
																	<span className="text-muted fw-normal">{row.position_name}</span>
																</div>
															</div>
														</DataTableRow>
														<DataTableRow>
															{/* Masa Pajak */}
															<span className="tb-lead no-wrap">12</span>
														</DataTableRow>
														<DataTableRow>
															{/* Tahun Pajak */}
															<span className="tb-lead no-wrap">{row.tax_period}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Pembetulan */}
															<span className="tb-lead no-wrap"></span>
														</DataTableRow>
														<DataTableRow>
															{/* Nomor Bukti Potong */}
															<span className="tb-lead no-wrap"></span>
														</DataTableRow>
														<DataTableRow>
															{/* Masa Perolehan Awal */}
															<span className="tb-lead no-wrap">{row.initial_acquisition_period}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Masa Perolehan Akhir */}
															<span className="tb-lead no-wrap">{row.final_acquisition_period}</span>
														</DataTableRow>
														<DataTableRow>
															{/* NPWP */}
															<span className="tb-lead no-wrap">{row.employee_npwp ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* NIK */}
															<span className="tb-lead no-wrap">{row.employee_ktp ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Nama */}
															<span className="tb-lead no-wrap">{row.employee_name ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Alamat */}
															<span className="tb-lead no-wrap">{row.employee_address_ktp ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Jenis Kelamin */}
															<span className="tb-lead no-wrap">{row.employee_gender ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* STATUS PTKP */}
															<span className="tb-lead no-wrap">{row.status_name ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Jumlah Tanggungan */}
															<span className="tb-lead no-wrap">{row.number_of_dependents ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Jabatan */}
															<span className="tb-lead no-wrap">{row.position_name ?? ''}</span>
														</DataTableRow>
														<DataTableRow>
															{/* WP Luar Negeri */}
															<span className="tb-lead no-wrap"></span>
														</DataTableRow>
														<DataTableRow>
															{/* Kode Negara */}
															<span className="tb-lead no-wrap"></span>
														</DataTableRow>
														<DataTableRow>
															{/* Kode Pajak */}
															<span className="tb-lead no-wrap">21-100-01</span>
														</DataTableRow>
														<DataTableRow>
															{/* Gaji */}
															<span className="tb-lead no-wrap">{formatNumber(row.salary_basic)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Tj. PPH */}
															<span className="tb-lead no-wrap">0</span>
														</DataTableRow>
														<DataTableRow>
															{/* Tunjangan lainnya, Lembur, Rapel dll	 */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_earning)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Honorium dan imbalan */}
															<span className="tb-lead no-wrap"></span>
														</DataTableRow>
														<DataTableRow>
															{/* Premi Asuransi */}
															<span className="tb-lead no-wrap">{formatNumber(parseInt(row.pph_jkk) + parseInt(row.pph_jkm) + parseInt(row.pph_bpjs_kesehatan))}</span>
														</DataTableRow>
														<DataTableRow>
															{/* penerimaan lainnya */}
															<span className="tb-lead no-wrap">{formatNumber(parseInt(row.pph_jkk) + parseInt(row.pph_jkm) + parseInt(row.pph_bpjs_kesehatan))}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Tantiem */}
															<span className="tb-lead no-wrap">{formatNumber(parseInt(row.recapitulation_insentif) + parseInt(row.recapitulation_thr) + parseInt(row.recapitulation_bonus))}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Jumlah Penghasilan Bruto */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_bruto)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Biaya Jabatan */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_bjabatan)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Iuran Pensiun Pegawai */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_jht)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Jumlah Pengurangan Neto */}
															<span className="tb-lead no-wrap">{formatNumber(row.salary_deduction)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Jumlah Penghasilan Neto */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_net)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Penghasilan Neto Sebelumnya */}
															<span className="tb-lead no-wrap"></span>
														</DataTableRow>
														<DataTableRow>
															{/* Jumlah Penghasil Neto Untuk Pph21 */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_net)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* ptkp */}
															<span className="tb-lead no-wrap">{formatNumber(row.status_ptkp)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Pkp Setahun */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_pkp)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Pph21 Setahun */}
															<span className="tb-lead no-wrap">{formatNumber(row.pph_21)}</span>
														</DataTableRow>
														<DataTableRow>
															{/* Pph21 Telah Di potong */}
															<span className="tb-lead no-wrap">0</span>
														</DataTableRow>
														<DataTableRow>
															{/* Pph21 Terhutang */}
															<span className="tb-lead no-wrap">0</span>
														</DataTableRow>
														<DataTableRow>
															{/* Pph21 Dan Pph26 */}
															<span className="tb-lead no-wrap">0</span>
														</DataTableRow>
														<DataTableRow>
															{/* Status Pindah */}
															<span className="tb-lead no-wrap">0</span>
														</DataTableRow>
														<DataTableRow>
															{/* NPWP Pemotong */}
															<span className="tb-lead no-wrap">497145904412000</span>
														</DataTableRow>
														<DataTableRow>
															{/* Nama Pemotong */}
															<span className="tb-lead no-wrap">Rudi Eko Putra</span>
														</DataTableRow>
														<DataTableRow>
															{/* Tanggal Potong */}
															<span className="tb-lead no-wrap">-</span>
														</DataTableRow>
													</DataTableItem>
												</>
											);
										})}
									</DataTableBody>
									<div className="card-inner py-2">
										<div className="text-center">
											{isLoadingData && <Spinner />}
											{payrolls?.values?.length == 0 && <span className="text-silent">No employee found</span>}
										</div>
									</div>
								</DataTable>
								<div className="mt-4 d-flex justify-between">
									{payrolls?.values?.length > 0 && (
										<PaginationComponent
											itemPerPage={payrolls.limit}
											totalItems={payrolls.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
									)}
								</div>
							</div>
						</>
					) : (
						<>
							<Block className="mt-5">
								<div className="justify-center flex-column align-center">
									<div className="nk-block-image w-200px">
										<EmptyIcon />
									</div>
									<BlockContent>
										<div className="nk-block-content-head pb-4 px-lg-4 text-center mt-4">
											<h5>Create your Report!</h5>
											<p className="text-soft">
												Create tax piece report.
											</p>
										</div>
									</BlockContent>
									<BlockContent className="flex-shrink-0">
										<Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
											Create Report
										</Button>
									</BlockContent>
								</div>
							</Block>
						</>
					)}
				</Block>

				<CreateReport
					open={view.add}
					formData={formData}
					setFormData={setFormData}
					onSubmit={onFilterApplied}
					isLoading={isLoadingData}
				/>

				<ColumnList
					open={view.columns}
					onSubmit={onFilterApplied}
					columns={columns}
					setColumns={setColumns}
					isLoading={isLoadingData}
				/>
				{(view.add || view.columns) && <div className="toggle-overlay" onClick={toggle}></div>}
			</Content>
		</React.Fragment >
	);
};
export default TaxPieceReport;
