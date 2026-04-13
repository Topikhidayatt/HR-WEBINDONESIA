import React, { useEffect, useMemo, useState } from "react";

import Swal from "sweetalert2";
import { debounce } from 'lodash';
import download from "downloadjs";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert, Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { useLazyCompanyPositionMiscListQuery } from "@utils/miscHrmsApi";

import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/utils";
import { memoizedUserSelector, selectCurrentToken } from "../../../store/reducers/authSlice";
import { useTaxPieceApprovalMutation, useTaxPieceExportMutation, useTaxPieceGenerateMutation, useTaxPieceViewDataQuery, useTaxPieceViewHeaderQuery } from "./taxPieceApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, UserAvatar } from "../../../components/Component";

import "./index.css";

const TaxPieceSummary = () => {
	const token = useSelector(selectCurrentToken)
	const user = useSelector(memoizedUserSelector);
	const navigate = useNavigate();
	const { canAccess } = useAccess();
	const title = 'Tax Piece Detail';
	const location = useLocation();

	const id = location.state;

	const [positions, setPositions] = useState([]);
	const [isLoadingApproval, setIsLoadingApproval] = useState(false);
	const [isLoadingGenerate, setIsLoadingGenerate] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [filterSearch, setFilterSearch] = useState("");
	const [taxPieceDetail, setTaxPieceDetail] = useState([]);
	const [taxPieceHeader, setTaxPieceHeader] = useState(null);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterPos, setFilterPos] = useState([]);

	const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
	const [progressText, setProgressText] = useState('Waiting');
	const [progress, setProgress] = useState(0);
	const [otherJobs, setOtherJobs] = useState(0);

	const { data: headers, refetch } = useTaxPieceViewHeaderQuery(id);
	const { data: details, isLoading, isFetching, refetch: refetchDetail } = useTaxPieceViewDataQuery({
		id,
		filters: {
			page: currentPage,
			limit: itemPerPage,
			search: filterSearch,
			position: filterPos.map((item) => item.value),
		}
	});

	const [getPositionCompanyApi] = useLazyCompanyPositionMiscListQuery();
	const [generateTaxPieceApi] = useTaxPieceGenerateMutation();
	const [exportTaxPieceApi] = useTaxPieceExportMutation();
	const [taxPieceApprovalApi] = useTaxPieceApprovalMutation();

	const getData = async (companyId) => {
		const { data: employees } = await getPositionCompanyApi({ company: companyId });
		setPositions(employees);
	}

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			if (type == 'excel') {
				const { data } = await exportTaxPieceApi({
					filters: {
						search: filterSearch,
						position: filterPos.map((item) => item.value),
					},
					id,
					type: 'excel',
				});
				download(data, 'tax-piece.xlsx');
			} else {
				const { data } = await exportTaxPieceApi({
					filters: {
						search: filterSearch,
						position: filterPos.map((item) => item.value),
					},
					id,
					type: 'csv',
				});
				download(data, 'tax-piece.csv');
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

	useEffect(() => {
		if (details && headers) {
			if (headers && headers.company_id && positions.length == 0) {
				getData(headers.company_id);
			}

			setTaxPieceHeader(headers);
			setTaxPieceDetail(details);
		}
	}, [headers, details]);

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
		let sse;

		sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/taxPiece/${id}/process`, {
			withCredentials: true,
			authorizationHeader: `Bearer ${token}`
		});

		async function getRealtimeData(data) {
			if (data.totalDone == 0 && data.totalProcess == 0) {
				if (isOnProgressWorker) {
					await refetch();
					onPageChange(1);
				}

				setProgress(0);
				setIsOnProgressWorker(false);
			} else {
				setIsOnProgressWorker(true);
				if (data.totalDone == 1) {
					setProgressText('Finalizing');
				} else if (data.totalDone != data.totalProcess) {
					setOtherJobs(0);
					setProgressText('Processing');
				} else {
					if (data.otherJobs > 0) {
						setOtherJobs(data.otherJobs);
					}
					setProgressText('Waiting');
				}

				const percentage = ((data.totalProcess - data.totalDone) / data.totalProcess) * 100;

				setProgress(percentage.toFixed(1));
			}
		}

		sse.onmessage = async (event) => await getRealtimeData(JSON.parse(event.data));
		sse.onerror = (e) => {
			// error log here 
			sse.close();
		}

		return () => {
			sse?.close();
		};
	}, [isOnProgressWorker]);

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);


	const onFilterDropdownApply = () => {
		setFilterPos(filterPosTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterPos([]);
		setFilterPosTemp([]);
	}

	const handleGenerate = (e) => {
		e.preventDefault();

		Swal.fire({
			title: `${taxPieceHeader.tax_piece_generated > 0 ? 'Regenerate' : 'Generate'} Tax Piece?`,
			text: `Are you sure want to ${taxPieceHeader.tax_piece_generated > 0 ? 'Regenerate' : 'Generate'} this Tax Piece?`,
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, ${taxPieceHeader.tax_piece_generated > 0 ? 'regenerate' : 'generate'}`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingGenerate(true);
					await generateTaxPieceApi(id).unwrap();

					setIsOnProgressWorker(true);
					setProgress(0);
					setProgressText('Waiting');

					setAlert({
						open: true,
						message: `Tax Piece Generate has been scheduled`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setIsLoadingGenerate(false);
				}
			}
		});
	}

	const handlePublish = () => {
		Swal.fire({
			title: `Publish Tax Piece?`,
			text: "Are you sure want to publish this Tax Piece?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Publish`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingApproval(true);
					await taxPieceApprovalApi({ id, type: 'publish' }).unwrap();

					setAlert({
						open: true,
						message: `Tax Piece Has Been Published`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					await refetch();
					setIsLoadingApproval(false);
				}
			}
		});
	}

	const handleApprove = () => {
		Swal.fire({
			title: `Approve Tax Piece?`,
			text: "Are you sure want to approve this Tax Piece?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Approve`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingApproval(true);
					await taxPieceApprovalApi({ id, type: 'approve' }).unwrap();

					setAlert({
						open: true,
						message: `Tax Piece Has Been Approved`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					await refetch();
					setIsLoadingApproval(false);
				}
			}
		});
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetchDetail();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetchDetail();
	};

	const onViewClick = (e, salaryId) => {
		e.preventDefault();
		navigate('/payroll/tax-piece/detail', { state: { id: salaryId } });
	};

	return canAccess('recapitulation_detail') ? (
		<React.Fragment>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
							<BlockDes className="text-soft">
								<span>
									<Badge color={(taxPieceHeader && taxPieceHeader?.tax_piece_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Staffly</Badge>
									<Badge color={(taxPieceHeader && taxPieceHeader?.tax_piece_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Staffly</Badge>
									<Badge color={(taxPieceHeader && taxPieceHeader?.tax_piece_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Staffly</Badge>
								</span>
							</BlockDes>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<div className="toggle-expand-content block">
									{!isLoading ? (
										<ul className="nk-block-tools g-3">
											{isOnProgressWorker ? (
												<li>
													<div className="w-250px d-flex flex-column">
														<span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
														<Progress striped animated value={progress} className="progress-lg bg-light" />
													</div>
												</li>
											) : (
												<>
													{['supervisor'].includes(user.user_role) && canAccess('taxpiece_edit') && taxPieceHeader?.tax_piece_status == 0 && (
														<li>
															<div className="toggle-wrap nk-block-tools-toggle">
																<Button color="primary" onClick={handleGenerate}>
																	{isLoadingGenerate ? <Spinner color="dark" size='sm' /> : taxPieceHeader?.tax_piece_generated > 0 ? 'Regenerate' : 'Generate'}
																</Button>
															</div>
														</li>
													)}
													{taxPieceHeader?.inCompleteData?.length == 0 && (
														<>
															{user.user_role == 'supervisor' && taxPieceHeader?.tax_piece_status == 0 && canAccess('taxpiece_publish') && (
																<li>
																	<Button color="primary" onClick={() => handlePublish()}>
																		{isLoadingApproval ? <Spinner color="light" size={"sm"} /> : "Publish"}
																	</Button>
																</li>
															)}
															{user.user_role == 'manager' && taxPieceHeader?.tax_piece_status == 2 && canAccess('taxpiece_approve') && (
																<li>
																	<Button color="primary" onClick={() => handleApprove()}>
																		{isLoadingApproval ? <Spinner color="light" size={"sm"} /> : "Approved"}
																	</Button>
																</li>
															)}
														</>
													)}
												</>
											)}

										</ul>
									) : <></>}
								</div>
							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
					{taxPieceHeader?.inCompleteData?.length > 0 && (
						<Alert className="alert-icon mt-3" color="warning" fade>
							<Icon name="check-circle" />
							{`${taxPieceHeader.inCompleteData
								.map(item => `${item.employee_name} (${item.employee_nip})`)
								.join(', ')} status PTKP is incomplete, we cannot proceed tax piece before data completed.`}
						</Alert>
					)}
				</BlockHead>

				<Block>
					{(taxPieceHeader != null) ? (
						<>
							<DataTable className="card-stretch">
								<div className="card-inner">
									<Row>
										<Col md="4">
											<small className="tb-head">COMPANY</small>
											<h5>{taxPieceHeader.company_name}</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">TOTAL EMPLOYEE</small>
											<h5>
												{`${taxPieceHeader?.tax_piece_total} / ${taxPieceHeader?.tax_piece_generated}`}
											</h5>
										</Col>
										<Col md="2">
											<small className="tb-head">PERIODE</small>
											<h5>{taxPieceHeader.tax_piece_year}</h5>
										</Col>
									</Row>
								</div>
								<div className="card-inner " style={{ padding: '15px' }}>
									<div className="card-title-group mx-1">
										<div className="card-tools">
											<ul className="nk-block-tools g-3">
												<li>
													<div className="form-inline flex-nowrap gx-3">
														<div className="form-wrap">
															<RSelect
																isMulti
																options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
																className="w-300px"
																placeholder="Filter Position"
																value={filterPosTemp}
																onChange={(val) => setFilterPosTemp(val)}
															/>
														</div>
														<div className="btn-wrap">
															<span className="d-none d-md-block">
																<Button
																	disabled={filterPosTemp.length == 0}
																	color="light"
																	outline
																	className="btn-dim"
																	onClick={() => onFilterDropdownApply()}
																>
																	Apply
																</Button>
																{filterPos.length > 0 && <Button
																	color="danger"
																	outline
																	className="btn ms-1"
																	onClick={() => onFilterDropdownReset()}
																>
																	Reset
																</Button>}
															</span>
														</div>
													</div>
												</li>
												{taxPieceDetail?.docs?.length > 0 && (
													<>
														<li>
															<UncontrolledDropdown>
																<DropdownToggle tag="a" className="btn btn-sm btn-light" disabled={isLoadingExport}>
																	{isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
																</DropdownToggle>
																<DropdownMenu className="dropdown-menu-xs">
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
																	</ul>
																</DropdownMenu>
															</UncontrolledDropdown>
														</li>
													</>
												)}
											</ul>
										</div>
										<div className="card-tools">
											<ul className="nk-block-tools g-3">
												<li>
													<div className="form-control-wrap">
														<div className="form-icon form-icon-right">
															<Icon name="search"></Icon>
														</div>
														<input
															type="text"
															className="form-control"
															id="default-04"
															placeholder="Search Name or NIP"
															onChange={filterSeachChanges}
														/>
													</div>
												</li>
											</ul>
										</div>
									</div>
								</div>

							</DataTable>
						</>
					) : (
						<div className="d-flex w-100 justify-content-center py-5">
							<Spinner color="dark" />
						</div>
					)}

					<DataTable className="card-stretch is-compact table-bordered table-payslip-summary mt-0">
						<DataTableBody compact>
							<DataTableHead>
								<DataTableRow>
									<span className="text-black fw-bold no-wrap">Name / Position</span>
								</DataTableRow>
								<DataTableRow>
									<span className="text-black fw-bold no-wrap">NIP</span>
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
									<span className="text-black fw-bold no-wrap">Tunjangan lainnya, Lembur, Rapel, DLL</span>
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
							</DataTableHead>

							{/*Head*/}
							{!isFetching && taxPieceDetail?.docs?.map((row, index) => {
								return (
									<DataTableItem key={index} className={` ${!row.status_name || !row.status_ptkp ? 'bg-warning' : ''}`}>
										<DataTableRow className={`nk-tb-col-tool ${!row.status_name || !row.status_ptkp ? 'bg-warning' : ''}`}>
											<div className="d-flex justify-between">
												<Link onClick={(ev) => onViewClick(ev, row.tax_piece_detail_id)}>
													<div className="user-card">
														<UserAvatar
															theme={row.avatarBg}
															className="sq"
															text={findUpper(row.employee_name)}
															image={row.employee_image}
														/>
														<div className="user-name">
															<span className="tb-lead no-wrap">{row.employee_name}</span>
															<span className="text-muted fw-normal">{row.position_name}</span>
														</div>
													</div>
												</Link>
											</div>
										</DataTableRow>
										<DataTableRow className={`${!row.status_name || !row.status_ptkp ? 'bg-warning' : ''}`}>
											<span className="tb-lead no-wrap">{row.employee_nip}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Masa Pajak */}
											<span className="tb-lead no-wrap">12</span>
										</DataTableRow>
										<DataTableRow>
											{/* Tahun Pajak */}
											<span className="tb-lead no-wrap">{taxPieceHeader.tax_piece_year}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Pembetulan */}
											<span className="tb-lead no-wrap">0</span>
										</DataTableRow>
										<DataTableRow>
											{/* Nomor Bukti Potong */}
											<span className="tb-lead no-wrap">{row.tax_piece_detail_number}</span>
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
											{/* WP Luar Negeri */}
											<span className="tb-lead no-wrap">N</span>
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
											{/* TODO:  Tj. PPH */}
											<span className="tb-lead no-wrap">
												{row.company_tax_status == 1 ? formatNumber(row.pph21) : 0}
											</span>
										</DataTableRow>
										<DataTableRow>
											{/* Tunjangan lainnya, Lembur, Rapel dll */}
											<span className="tb-lead no-wrap">{formatNumber(row.allowance)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Honorium dan imbalan */}
											<span className="tb-lead no-wrap">0</span>
										</DataTableRow>
										<DataTableRow>
											{/* Premi Asuransi */}
											<span className="tb-lead no-wrap">{formatNumber(row.insurance)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* penerimaan lainnya */}
											<span className="tb-lead no-wrap">0</span>
										</DataTableRow>
										<DataTableRow>
											{/* Tantiem */}
											<span className="tb-lead no-wrap">{formatNumber(row.bonus_combined)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Jumlah Penghasilan Bruto */}
											<span className="tb-lead no-wrap">{formatNumber(row.earning)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Biaya Jabatan */}
											<span className="tb-lead no-wrap">{formatNumber(row.bjabatan)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Iuran Pensiun Pegawai */}
											<span className="tb-lead no-wrap">{formatNumber(row.pension)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Jumlah Pengurangan Neto */}
											<span className="tb-lead no-wrap">{formatNumber(row.netto_earning)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Jumlah Penghasilan Neto */}
											<span className="tb-lead no-wrap">{formatNumber(row.netto_deduction)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Penghasilan Neto Sebelumnya */}
											<span className="tb-lead no-wrap">0</span>
										</DataTableRow>
										<DataTableRow>
											{/* Jumlah Penghasil Neto Untuk Pph21 */}
											<span className="tb-lead no-wrap">{formatNumber(row.netto_deduction)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* ptkp */}
											<span className="tb-lead no-wrap">{row.status_ptkp ? formatNumber(row.status_ptkp) : ''}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Penghasilan Kena Pajak Setahun */}
											<span className="tb-lead no-wrap">{formatNumber(row.pkp_yearly)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Pph21 Setahun */}
											<span className="tb-lead no-wrap">{formatNumber(row.pph21_yearly)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Pph21 Telah Di potong */}
											<span className="tb-lead no-wrap">0</span>
										</DataTableRow>
										<DataTableRow>
											{/* Pph21 Terhutang */}
											<span className="tb-lead no-wrap">{formatNumber(row.pph21_yearly)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Pph21 Dan Pph26 */}
											<span className="tb-lead no-wrap">{formatNumber(row.pph21_yearly)}</span>
										</DataTableRow>
										<DataTableRow>
											{/* Status Pindah */}
											<span className="tb-lead no-wrap">0</span>
										</DataTableRow>

									</DataTableItem>
								);
							})}
						</DataTableBody>

						{taxPieceDetail?.docs?.length == 0 && <div className="card-inner py-2">
							<div className="text-center">
								<span className="text-silent">No tax piece generated</span>
							</div>
						</div>}
					</DataTable>

					<div className="d-flex justify-between mt-4">
						{!isLoading && taxPieceDetail?.docs?.length > 0 && (
							<>
								<PaginationComponent
									itemPerPage={taxPieceDetail?.limit}
									totalItems={taxPieceDetail?.totalData}
									paginate={onPageChange}
									currentPage={currentPage}
								/>
								<div>
									<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (taxPieceDetail?.totalData) ? (taxPieceDetail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(taxPieceDetail?.totalData ?? 0) : 0}</span>
									<UncontrolledDropdown>
										<DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
											<Icon name="chevron-down"></Icon>
										</DropdownToggle>
										<DropdownMenu end className="dropdown-menu-xs">
											<ul className="link-check">
												<li>
													<span>Show</span>
												</li>
												<li className={itemPerPage === 20 ? "active" : ""}>
													<DropdownItem
														tag="a"
														href="#dropdownitem"
														onClick={(ev) => {
															ev.preventDefault();
															onLimitChange(20);
														}}
													>
														20
													</DropdownItem>
												</li>
												<li className={itemPerPage === 100 ? "active" : ""}>
													<DropdownItem
														tag="a"
														href="#dropdownitem"
														onClick={(ev) => {
															ev.preventDefault();
															onLimitChange(100);
														}}
													>
														100
													</DropdownItem>
												</li>
											</ul>
										</DropdownMenu>
									</UncontrolledDropdown>
								</div>
							</>
						)}
					</div>
				</Block>

			</Content>
		</React.Fragment >
	) : (
		<AccessDenied />
	);
};
export default TaxPieceSummary;
