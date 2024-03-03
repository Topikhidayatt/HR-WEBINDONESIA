import React, { useEffect, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import download from 'downloadjs';
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Form, Modal, ModalBody, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown, Toast,ToastHeader,ToastBody } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { selectCurrentToken } from "../../../store/reducers/authSlice";
import { usePrainvoiceDetailDataQuery, usePrainvoiceDetailHeaderQuery } from "./prainvoiceApi";
import { useRecapitulationGenerateMutation, useRecapitulationImportMutation, useRecapitulationTemplateMutation, useRecapitulationViewQuery } from "../../regional/recapitulation/recapitulationApi";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, Row, UserAvatar } from "../../../components/Component";

import './index.css';

const ToastProcess = () => {
    const [isOpen , setisOpen] = useState(false);

    const toggle = () => {setisOpen(!isOpen)};
    return (
    //   <div style={{ position: "relative", minHeight: "200px" }}>
        <Toast style={{ position: "fixed", zIndex: 1000, bottom: '50px', right: '30px' }}>
          <ToastHeader
		  	className="bg-danger"
            close={
              <>
                {/* <small>11 mins ago</small> */}
                <button className="close text-white" onClick={toggle}>
                  <Icon name="cross-sm" />
                </button>
              </>
            }
          >
            <strong className="text-white">Process 10 task</strong>
          </ToastHeader>
          <ToastBody className="bg-white">
			<div className="d-flex justify-between">
				<div className="d-flex align-item-center">
					<Icon name="clock" style={{ fontSize: '20px' }} />
					<span>PT UG Mandiri</span>
				</div>
				<div>
				<Icon name="check-circle-fill" className="text-success" style={{ fontSize: '20px' }} />
				</div>
			</div>
			<div className="d-flex justify-between mt-1 pt-1 border-top">
				<div className="d-flex align-item-center">
					<Icon name="clock" style={{ fontSize: '20px' }} />
					<span>PT UG Mandiri</span>
				</div>
				<div>
				<Spinner size="sm" color="primary" />
				</div>
			</div>
		  </ToastBody>
        </Toast>
    //   </div>
    )
  }

const PrainvoiceView = () => {
	const title = 'Prainvoice Detail';
	const location = useLocation();
	const navigate = useNavigate();

	const token = useSelector(selectCurrentToken);
	const { id } = location.state;

	const ids = 7306;
	const [sm, updateSm] = useState(false);
	const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
	const [progressText, setProgressText] = useState('Waiting');
	const [progress, setProgress] = useState(0);
	const [otherJobs, setOtherJobs] = useState(0);
	const [modalImport, setModalImport] = useState(false);
	const [isLoadingGenerate, setIsLoadingGenerate] = useState(false);
	const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
	const [isLoadingUpload, setIsLoadingUpload] = useState(false);
	const [isLoadingDelete, setIsLoadingDelete] = useState(false);
	const [fileImport, setFileImport] = useState(null);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [filterSearch, setFilterSearch] = useState('');
	const [recapDetail, setRecapDetail] = useState([]);
	const [recapHeader, setRecapHeader] = useState(null);
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})
	const [updateItem, setUpdateItem] = useState();

	const { data: headers } = usePrainvoiceDetailHeaderQuery(id);
	const { data: details, isLoading, isFetching, refetch: refetchDetail } = usePrainvoiceDetailDataQuery({
		id,
		filters: {
			page: currentPage,
			limit: itemPerPage,
			search: filterSearch
		}
	});

	const formData = headers;

	const [importApi] = useRecapitulationImportMutation();
	const [downloadTemplateApi] = useRecapitulationTemplateMutation();
	const [generateApi] = useRecapitulationGenerateMutation();
	const { data: recapitulation, refetch } = useRecapitulationViewQuery({
		id: ids, filters: {
			page: currentPage,
			limit: itemPerPage,
		}
	});

	const handleGenerate = (e) => {
		e.preventDefault();
		Swal.fire({
			title: `Generate Recapitulation`,
			text: "Are you sure want to generate this recapitulation?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, generate`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingGenerate(true);
					await generateApi(ids).unwrap();

					setIsOnProgressWorker(true);
					setProgress(0);
					setProgressText('Waiting');
					setAlert({
						open: true,
						message: `Recapitulation generate has been scheduled`,
						type: 'success',
					});
				} catch (err) {
					console.log(err);
					setAlert({
						open: true,
						message: err?.data?.message || err.message,
						type: 'danger',
					})
				} finally {
					setIsLoadingGenerate(false);
				}
			}
		});
	}

	const handleImport = async (event) => {
		event.preventDefault();
		setIsLoadingUpload(true);

		try {
			const formValues = new FormData();
			formValues.append('file', fileImport);

			await importApi({ id: ids, body: formValues }).unwrap();
			setIsOnProgressWorker(true);
			setProgress(0);
			setProgressText('Waiting');
			setModalImport(false);
			setAlert({
				open: true,
				message: `Recapitulation import has been scheduled`,
				type: 'success',
			});
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setModalImport(false);
			setIsLoadingUpload(false);
		}
	}

	const handleDownloadTemplate = async () => {
		setIsLoadingTemplate(true);

		try {
			const { data } = await downloadTemplateApi(ids);
			download(data, 'import-summary.xlsx');
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setIsLoadingTemplate(false);
		}
	}

	const handleFileChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const fileType = file.type;

			// Add '.xlsx' to the accepted file types
			if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
				// Valid file type
				setFileImport(file);
			} else {
				// Invalid file type, you may want to handle this case accordingly
				console.log('Invalid file type. Please select an image, PDF, or Excel file.');
			}
		}
	};

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	useEffect(() => {
		if (recapitulation) {
			setRecapHeader(recapitulation.header);
			setRecapDetail(recapitulation.detail);
		}
	}, [recapitulation]);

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

		sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/regional/recapitulation/${ids}/process`, {
			withCredentials: true,
			authorizationHeader: `Bearer ${token}`
		});

		async function getRealtimeData(data) {
			if (data.totalDone == 0 && data.totalProcess == 0) {
				if (isOnProgressWorker) {
					await refetch();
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
							<BlockDes className="text-soft">
								<span>
									<Badge color={(headers && headers?.invoice_company_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator UGBM</Badge>
									<Badge color={(headers && headers?.invoice_company_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor UGBM</Badge>
									<Badge color={(headers && headers?.invoice_company_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager UGBM</Badge>
									<Badge color={(headers && headers?.invoice_company_status > 3) ? 'primary' : 'light'} className="me-1">4 Supervisor {headers && headers?.company_name}</Badge>
									<Badge color={(headers && headers?.invoice_company_status > 4) ? 'primary' : 'light'} className="me-1">5 Manager {headers && headers?.company_name}</Badge>
								</span>
							</BlockDes>
						</BlockHeadContent>
						<BlockHeadContent>
							<div className="toggle-wrap nk-block-tools-toggle">
								<Button
									className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
									onClick={() => updateSm(!sm)}
								>
									<Icon name="menu-alt-r"></Icon>
								</Button>
								{(recapHeader && recapHeader.recap_branch_status == 0) ? (
									<div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
										<ul className="nk-block-tools g-3">
											{isOnProgressWorker && (
												<li>
													<div className="w-250px d-flex flex-column">
														<span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
														<Progress striped animated value={progress} className="progress-lg bg-light">
														</Progress>
													</div>
												</li>
											)}
											{!isOnProgressWorker && <>
												{(recapDetail && recapDetail.totalData == 0) && (
													<li>
														<Link tag="a" className="btn btn-primary" onClick={handleGenerate}>
															{isLoadingGenerate ? <Spinner color="dark" size='sm' /> : 'Generate'}
														</Link>
													</li>
												)}
												<li>
													<Link tag="a" className="btn btn-success" onClick={(e) => {
														e.preventDefault();
														setModalImport(true);
													}}>
														Publish
													</Link>
												</li>
												<li>
													<Link tag="a" className="btn btn-light" onClick={(e) => {
														e.preventDefault();
														setModalImport(true);
													}}>
														Update Item
													</Link>
												</li>
											</>}
										</ul>
									</div>
								) : <></>}
							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>


				<Block>
					{(headers != null && !isFetching) ? (
						<>
							<DataTable className="card-stretch">
								<div className="card-inner">
									<Row>
										<Col md="3">
											<small className="tb-head">COMPANY</small>
											<h5>{headers.company_name}</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">PERIODE</small>
											<h5>{moment(`${headers.invoice_company_year}-${headers.invoice_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">ATTENDANCE</small>
											<h5>
												<span>{moment(headers.invoice_company_att_start).format('DD MMM YYYY')}</span>
												{' '} - {' '}
												<span>{moment(headers.invoice_company_att_end).format('DD MMM YYYY')}</span>
											</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">TOTAL EMPLOYEE</small>
											<h5>
												<span>
													{headers.invoice_company_total_employee}
												</span>
												{headers.invoice_company_total_done > 0 ? <span>
													{` / ${headers?.invoice_company_total_done}`}
												</span> : ''}
											</h5>
										</Col>
									</Row>
								</div>
							</DataTable>
							<DataTable className="card-stretch mt-0 table-payslip-summary">
								<DataTableBody>
									<DataTableHead>
										<DataTableRow size="lg" style={{ width: '1000px' }}>
											<span className="text-dark">Name / Position</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-dark">NIP</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-dark">Group</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-dark">Branch</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black">Status</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Basic Salary</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">UMP</span>
										</DataTableRow>
										{headers?.allowance.map((item, index) => (
											<DataTableRow size="sm" key={index}>
												<span className="text-black no-wrap">{item.invoice_template_name}</span>
											</DataTableRow>
										))}
										{headers?.earning.map((item, index) => (
											<DataTableRow size="sm" key={index}>
												<span className="text-black no-wrap">{item.invoice_template_name}</span>
											</DataTableRow>
										))}
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Rapel</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">{headers?.company_label_overtime}</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">{headers?.company_label_meal_overtime}</span>
										</DataTableRow>
										{headers.company_absence_deduction_invoice && (
											<DataTableRow size="sm">
												<span className="text-black no-wrap">Pot. Ketidakhadiran</span>
											</DataTableRow>
										)}
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Total Earning</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Uang Muka</span>
										</DataTableRow>
										{headers?.insurance.map((item, index) => (
											<DataTableRow size="sm" key={index}>
												<span className="text-black no-wrap">{item.invoice_template_name}</span>
											</DataTableRow>
										))}
										<DataTableRow size="sm">
											<span className="text-black no-wrap">THR</span>
										</DataTableRow>
										{headers?.taxStatus && (
											<DataTableRow size="sm">
												<span className="text-black no-wrap">Pot. Pph21</span>
											</DataTableRow>
										)}
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Tagihan Per Pegawai</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Management Fee</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Ppn</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="text-black no-wrap">Total Tagihan</span>
										</DataTableRow>
									</DataTableHead>
									{/*Head*/}
									{details?.docs?.map((item, idx) => {
										return (
											<DataTableItem key={idx}>
												<DataTableRow className="nk-tb-col-tool">
													<div className="d-flex justify-between">
														<Link onClick={(ev) => { onViewClick(ev, item.salary_id); }}>
															<div className="user-card">
																<UserAvatar
																	theme={item.avatarBg}
																	className="sm"
																	text={findUpper(item.employee_name)}
																	image={item.image}
																></UserAvatar>
																<div className="user-name">
																	<span className="tb-lead">{item.employee_name}</span>
																	<span className="text-muted fw-normal">{item.position_name}</span>
																</div>
															</div>
														</Link>
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#edit"
																			onClick={(ev) => {
																				onViewClick(ev, item.salary_id);
																			}}
																		>
																			<span>View Detail</span>
																		</DropdownItem>
																	</li>
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#edit"
																			onClick={(ev) => {
																				onBenefitClick(ev, item.salary_id);
																			}}
																		>
																			<span>View Benefit</span>
																		</DropdownItem>
																	</li>
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</div>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="text-dark">{item.employee_nip}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">{item.company_group_name}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">{item.branch_name}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">{item.status_name}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_basic)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_ump)}</span>
												</DataTableRow>
												{item?.allowance?.map((allowance) => (
													<DataTableRow size="sm">
														<span className="sub-text no-wrap">Rp. {formatNumber(allowance.invoice_earning_value)}</span>
													</DataTableRow>
												))}
												{item?.earning?.map((earning) => (
													<DataTableRow size="sm">
														<span className="sub-text no-wrap">Rp. {formatNumber(earning.invoice_earning_value)}</span>
													</DataTableRow>
												))}
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_rapel)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_overtime)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_overtime_meal)}</span>
												</DataTableRow>
												{headers.company_absence_deduction_invoice && (
													<DataTableRow size="sm">
														<span className="sub-text no-wrap">Rp. {formatNumber(item.recapitulation_absent_value)}</span>
													</DataTableRow>
												)}
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_total_earning)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_uang_muka)}</span>
												</DataTableRow>
												{item?.insurance?.map((insurance) => (
													<DataTableRow size="sm">
														<span className="sub-text no-wrap">Rp. {formatNumber(insurance.invoice_deduction_value)}</span>
													</DataTableRow>
												))}
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_thr)}</span>
												</DataTableRow>
												{headers?.taxStatus && (
													<>
														<DataTableRow size="sm">
															<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_pph21)}</span>
														</DataTableRow>
													</>
												)}
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_subtotal)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_management_fee)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_ppn)}</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Rp. {formatNumber(item.invoice_detail_total)}</span>
												</DataTableRow>
											</DataTableItem>
										);
									})}
								</DataTableBody>

								{details?.docs?.length == 0 && <div className="card-inner py-2">
									<div className="text-center">
										<span className="text-silent">No payslips generated</span>
									</div>
								</div>}
							</DataTable>
						</>
					) : (
						<div className="d-flex w-100 justify-content-center py-5">
							<Spinner color="dark" />
						</div>
					)}

					<div className="card-inner py-2">
						<div className="text-center">
							{details?.docs?.length == 0 && <span className="text-silent">No prainvoice employee found</span>}
						</div>
						<div className="d-flex justify-between">
							{!isLoading && details?.docs?.length > 0 && (
								<PaginationComponent
									itemPerPage={details?.limit}
									totalItems={details?.totalData}
									paginate={onPageChange}
									currentPage={currentPage}
								/>
							)}
							<div>
								<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (details?.totalData) ? (details?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(details?.totalData ?? 0) : 0}</span>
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
						</div>
					</div>
				</Block>

				<Modal isOpen={modalImport} toggle={() => setModalImport(false)} className="modal-dialog-centered" size="md">
					<ModalBody>
						<a
							href="#cancel"
							onClick={(ev) => {
								ev.preventDefault();
								setModalImport(false);
							}}
							className="close"
						>
							<Icon name="cross-sm"></Icon>
						</a>
						<div className="p-2">
							<h5 className="title">Update Item</h5>
							<div className="mt-4">
								<Form className="row gy-4" onSubmit={handleImport}>
									<Col md="12">
										<div className="form-group">
											<label className="form-label">Item Name</label>
											<RSelect
											options={[
												{value: 'basic_salary', label: 'Basic Salary'},
												{value: 'ump', label: 'UMP'},
												{value: 'bul', label: 'BUL'},
												{value: 'buml', label: 'BUML'},
												{value: 'allowance', label: 'Allowance'},
												{value: 'rapel', label: 'Rapel'},
												{value: 'uang_muka', label: 'Uang Muka'},
												{value: 'insurance', label: 'Insurance'},
												{value: 'thr', label: 'THR'}
											]}
											// value={updateItem}
											onChange={(e) => setUpdateItem(e.value)}
											/>
										</div>
									</Col>
									{updateItem === 'allowance' && (
										<Col md="12">
											<div className="form-group">
											<label className="form-label">Allowance</label>
											<RSelect
											options={[
												{value: '1', label: 'Tunjangan Transport'}
											]}
											/>
											</div>
										</Col>
									)}
									{updateItem === 'insurance' && (
										<Col md="12">
											<div className="form-group">
											<label className="form-label">Insurance</label>
											<RSelect
											options={[
												{value: '1', label: 'Manulife'}
											]}
											/>
											</div>
										</Col>
									)}
									<Col md="12">
										<div className="form-group">
											<div className="d-flex flex-row justify-content-between">
												<label className="form-label">Document</label>
												<div>
													{isLoadingTemplate ? <Spinner size="sm" /> : <Badge pill color="light" className="clickable" onClick={handleDownloadTemplate}>
														Download Template
													</Badge>}
												</div>
											</div>
											<div className="form-control-wrap">
												<div className="form-file">
													<input required type="file" accept=".xlsx" className="btn btn-outline-light w-100" id="customMultipleFiles" onChange={handleFileChange} />
												</div>
											</div>
										</div>
									</Col>
									<Col size="12">
										<ul className="align-center flex-wrap flex-sm-nowrap gx-4 gy-2">
											<li>
												<Button color="primary" size="md" type="submit" disabled={isLoadingUpload}>
													{isLoadingUpload ? <Spinner color="light" size={"sm"} /> : "Submit"}
												</Button>
											</li>
											<li>
												<Button
													onClick={(ev) => {
														ev.preventDefault();
														setModalImport(false);
													}}
													className="link link-light"
												>
													Cancel
												</Button>
											</li>
										</ul>
									</Col>
								</Form>
							</div>
						</div>
					</ModalBody>
				</Modal>
				<ToastProcess />
			</Content>
		</React.Fragment>
	);
};
export default PrainvoiceView;
