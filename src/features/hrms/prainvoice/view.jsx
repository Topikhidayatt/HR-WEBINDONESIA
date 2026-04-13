import React, { useEffect, useMemo, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import { debounce } from 'lodash';
import download from "downloadjs";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, Toast, ToastBody, ToastHeader, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ImportModal from "./importModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/utils";
import { useInvoiceCreateMutation } from "../invoice/invoiceApi";
import { useLazyCompanyPositionMiscListQuery } from "../../../utils/miscHrmsApi";
import { memoizedUserSelector, selectCurrentToken } from "../../../store/reducers/authSlice";
import { Block, BlockBetween, BlockDes, BlockHead, BlockHeadContent, BlockTitle, Button, Col, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, Row, RSelect, UserAvatar } from "../../../components/Component";
import { usePrainvoiceAddNewEarningMutation, usePrainvoiceApprovedMutation, usePrainvoiceCheckedMutation, usePrainvoiceDeleteEarningMutation, usePrainvoiceDeleteMutation, usePrainvoiceDetailDataQuery, usePrainvoiceDetailHeaderQuery, usePrainvoiceEditEarningMutation, usePrainvoiceExportCsvMutation, usePrainvoiceExportExcelMutation, usePrainvoiceGenerateMutation, usePrainvoiceImportMutation, usePrainvoicePublishMutation } from "./prainvoiceApi";

import './index.css';
import EarningModal from "./EarningModal";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const ToastProcess = () => {
	const [isOpen, setisOpen] = useState(false);

	const toggle = () => { setisOpen(!isOpen) };

	return (
		<Toast style={{ position: "fixed", zIndex: 1000, bottom: '50px', right: '30px' }}>
			<ToastHeader
				className="bg-danger"
				close={
					<>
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
	)
}

const PrainvoiceView = () => {
	const title = 'Prainvoice Detail';
	const location = useLocation();
	const user = useSelector(memoizedUserSelector);
	const token = useSelector(selectCurrentToken);
	const navigate = useNavigate();
	const { id } = location.state;
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [positions, setPositions] = useState([]);
	const [isLoadingDelete, setIsLoadingDelete] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [isLoadingApproval, setIsLoadingApproval] = useState({ checked: false, approve: false, publish: false });
	const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
	const [progressText, setProgressText] = useState('Waiting');
	const [progress, setProgress] = useState(0);
	const [otherJobs, setOtherJobs] = useState(0);
	const [modalEarning, setModalEarning] = useState({ modal: false, id: null, earning: null });
	const [modalImport, setModalImport] = useState(false);
	const [isLoadingGenerate, setIsLoadingGenerate] = useState(false);
	const [isLoadingUpload, setIsLoadingUpload] = useState(false);
	const [isLoadingEarning, setIsLoadingEarning] = useState(false);
	const [isLoadingCreate, setIsLoadingCreate] = useState(false);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterPos, setFilterPos] = useState([]);
	const [filterSearch, setFilterSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [prainvoiceHeader, setPrainvoiceHeader] = useState(null);
	const [prainvoicedetail, setPrainvoiceDetail] = useState([]);
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	});
	const [importData, setImportData] = useState({
		form: 'import',
		earning: '',
		type: '',
		allowance: '',
		insurance: '',
		file: '',
	});

	const [getPositionCompanyApi] = useLazyCompanyPositionMiscListQuery();

	const { data: headers, refetch } = usePrainvoiceDetailHeaderQuery(id);
	const { data: details, isLoading, isFetching, refetch: refetchDetail } = usePrainvoiceDetailDataQuery({
		id,
		filters: {
			page: currentPage,
			limit: itemPerPage,
			search: filterSearch,
			position: filterPos.map((item) => item.value),
		}
	});

	const [deleteEarningApi] = usePrainvoiceDeleteEarningMutation();
	const [editEarningApi] = usePrainvoiceEditEarningMutation();
	const [deletePrainvoiceApi] = usePrainvoiceDeleteMutation();
	const [createInvoiceApi] = useInvoiceCreateMutation();
	const [checkedPrainvoiceApi] = usePrainvoiceCheckedMutation();
	const [publishPrainvoiceApi] = usePrainvoicePublishMutation();
	const [approvedPrainvoiceApi] = usePrainvoiceApprovedMutation();
	const [importPrainvoiceApi] = usePrainvoiceImportMutation();
	const [generatePrainvoiceApi] = usePrainvoiceGenerateMutation();
	const [exportPrainvoiceCsvAPi] = usePrainvoiceExportCsvMutation();
	const [exportPrainvoiceExcelAPi] = usePrainvoiceExportExcelMutation();
	const [addNewEarningApi] = usePrainvoiceAddNewEarningMutation();

	const getData = async (companyId) => {
		const { data: employees } = await getPositionCompanyApi({ company: companyId });
		setPositions(employees);
	}

	useEffect(() => {
		if (details && headers) {
			if (headers && headers.company_id) {
				getData(headers.company_id);
			}

			setPrainvoiceHeader(headers);
			setPrainvoiceDetail(details);
		}

	}, [details, headers]);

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
		const retryTimeoutRef = { current: null };
		const sseRef = { current: null };

		function connectSSE(retryCount = 0) {
			const sse = new EventSource(`${import.meta.env.VITE_API_URL}/api/v1/hrms/prainvoice/${id}/process`, {
				withCredentials: true,
				authorizationHeader: `Bearer ${token}`
			});

			sseRef.current = sse;

			async function getRealtimeData(data) {
				if (data.totalDone == 0 && data.totalProcess == 0) {
					if (isOnProgressWorker) {
						await refetch();
						await refetchDetail();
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

					const totalDone = data.totalDone || 0;
					const totalProcess = data.totalProcess || 0;

					// Handle division by zero
					const percentage = totalProcess === 0 ? 0 : (totalDone / totalProcess) * 100;
					setProgress(percentage.toFixed(1));
				}
			}

			sse.onmessage = async (event) => {
				await getRealtimeData(JSON.parse(event.data));
			};

			sse.onerror = () => {
				console.error("SSE disconnected, retrying...");

				sse.close();

				// Exponential backoff retry
				const delay = Math.min(1000 * 2 ** retryCount, 30000); // max 30s
				retryTimeoutRef.current = setTimeout(() => {
					connectSSE(retryCount + 1);
				}, delay);
			};
		}

		connectSSE();

		return () => {
			if (sseRef.current) {
				sseRef.current.close();
			}
			if (retryTimeoutRef.current) {
				clearTimeout(retryTimeoutRef.current);
			}
		};
	}, []);

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
		};
	});

	const handlePublish = () => {
		Swal.fire({
			title: `Publish Prainvoice?`,
			text: "Are you sure want to Publish this prainvoice?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Publish`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingApproval({ ...isLoadingApproval, publish: true });
					await publishPrainvoiceApi(id).unwrap();

					setAlert({
						open: true,
						message: `Prainvoice has been Checked`,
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
					setIsLoadingApproval({ ...isLoadingApproval, publish: false });
				}
			}
		});
	}

	const handleDelete = () => {
		Swal.fire({
			title: `Delete Prainvoice?`,
			text: "Are you sure want to Delete this Prainvoice? this action cannot be revert!",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingDelete(true);

					await deletePrainvoiceApi(id).unwrap();

					setAlert({
						open: true,
						message: `Prainvoice Has Been Deleted`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setIsLoadingDelete(true);
					setTimeout(() => {
						navigate('/payroll/pra-invoice');
					}, 1000);
				}
			}
		});
	}

	const handleChecked = () => {
		Swal.fire({
			title: `Checked Prainvoice?`,
			text: "Are you sure want to Checked this prainvoice?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Checked`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingApproval({ ...isLoadingApproval, checked: true });
					await checkedPrainvoiceApi(id).unwrap();

					setAlert({
						open: true,
						message: `Prainvoice has been Checked`,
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
					setIsLoadingApproval({ ...isLoadingApproval, checked: false });
				}
			}
		});
	}

	const handleApprove = () => {
		Swal.fire({
			title: `Approve Prainvoice?`,
			text: "Are you sure want to Approve this prainvoice?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Approve`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingApproval({ ...isLoadingApproval, approve: true });
					await approvedPrainvoiceApi(id).unwrap();

					setAlert({
						open: true,
						message: `Prainvoice has been Approved`,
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
					setIsLoadingApproval({ ...isLoadingApproval, approve: false });
				}
			}
		});
	}

	const handleGenerate = (e) => {
		e.preventDefault();

		if (prainvoiceHeader?.overtime_id == 0) {
			Swal.fire({
				icon: "error",
				title: "Component Incomplete",
				text: "Please set overtime in company setting!",
				focusConfirm: false,
			});
			return false;
		}

		Swal.fire({
			title: `Generate Prainvoice`,
			text: "Are you sure want to generate this Prainvoice?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, generate`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingGenerate(true);
					await generatePrainvoiceApi(id).unwrap();

					setIsOnProgressWorker(true);
					setProgress(0);
					setProgressText('Waiting');

					setAlert({
						open: true,
						message: `Prainvoice Generate has been scheduled`,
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

	const handleImport = async (sData) => {
		setIsLoadingUpload(true);

		try {
			if (sData.form == 'import') {
				const formValues = new FormData();
				formValues.append('file', sData.file);
				formValues.append('type', sData.type.value);

				if (sData.type.value == 'allowance') {
					formValues.append('allowance', sData.allowance.value);
				}

				if (sData.type.value == 'earning') {
					formValues.append('earning', sData.earning.value);
				}

				if (sData.type.value == 'insurance') {
					formValues.append('insurance', sData.insurance.value);
					formValues.append('isBpjsKes', sData.isBpjsKes);
				}

				await importPrainvoiceApi({ id: id, body: formValues }).unwrap();
				setIsOnProgressWorker(true);
				setProgress(0);
				setProgressText('Waiting');
				setModalImport(false);
				setAlert({
					open: true,
					message: `Prainvoice import has been scheduled`,
					type: 'success',
				});
			} else {
				await addNewEarningApi({
					id,
					body: {
						name: sData.earning,
					}
				}).unwrap();
				setAlert({
					open: true,
					message: `Prainvoice Earning Has Been Added`,
					type: 'success',
				});

				await refetch();
				await refetchDetail();
			}
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message,
				type: 'danger',
			})
		} finally {
			setImportData({
				form: 'import',
				earning: '',
				type: '',
				allowance: '',
				insurance: '',
				file: '',
			});
			setModalImport(false);
			setIsLoadingUpload(false);
		}
	}

	const handleEditEarning = async (sData) => {
		setIsLoadingEarning(true);

		try {
			await editEarningApi({
				id: sData.id,
				body: {
					name: sData.earning,
				}
			}).unwrap();

			setAlert({
				open: true,
				message: `Prainvoice Earning Has Been Updated`,
				type: 'success',
			});

			await refetch();
			await refetchDetail();
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message,
				type: 'danger',
			})
		} finally {
			setImportData({
				form: 'import',
				earning: '',
				type: '',
				allowance: '',
				insurance: '',
				file: '',
			});
			setModalImport(false);
			setModalEarning({ modal: false, id: null, earning: null })
			setIsLoadingEarning(false);
		}
	}

	const handleDeleteEarning = (id) => {
		Swal.fire({
			title: `Delete Earning?`,
			text: "Are you sure want to Delete this Earning? this action cannot be revert!",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingUpload(true);

					await deleteEarningApi(id).unwrap();

					setAlert({
						open: true,
						message: `Earning Has Been Deleted`,
						type: 'success',
					});
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setImportData({
						form: 'import',
						earning: '',
						type: '',
						allowance: '',
						insurance: '',
						file: '',
					});
					setModalImport(false);
					setIsLoadingUpload(false);
				}
			}
		});
	}

	const handleCreateInvoice = () => {
		Swal.fire({
			title: `Create Invoice?`,
			text: "Are you sure want to create  Invoice?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Create`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingCreate(true);
					let data = await createInvoiceApi(id).unwrap();

					setAlert({
						open: true,
						message: `Invoice has been Created`,
						type: 'success',
					});

					setTimeout(() => {
						navigate('/payroll/invoice/view', { state: { id: data } });
					}, 1000);
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					await refetch();
					setIsLoadingCreate(false);
				}
			}
		});
	}

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			if (type == 'excel') {
				const { data } = await exportPrainvoiceExcelAPi({
					id,
					filters: {
						search: filterSearch,
						position: filterPos.map((item) => item.value),
					}
				});
				download(data, 'prainvoice.xlsx');
			} else {
				const { data } = await exportPrainvoiceCsvAPi({
					id,
					filters: {
						search: filterSearch,
						position: filterPos.map((item) => item.value),
					}
				});

				download(data, 'prainvoice.csv');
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

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const onFilterDropdownApply = () => {
		setFilterPos(filterPosTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterPos([]);
		setFilterPosTemp([]);
	}

	return canAccess('pra_invoice_detail') ? (
		<React.Fragment>
			<Head title={title} />
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>
								{title}
							</BlockTitle>
							<BlockDes className="text-soft">
								<span>
									<Badge color={(prainvoiceHeader && prainvoiceHeader?.invoice_company_status > 0) ? 'primary' : 'light'} className="me-1">1 Operator Staffly</Badge>
									<Badge color={(prainvoiceHeader && prainvoiceHeader?.invoice_company_status > 1) ? 'primary' : 'light'} className="me-1">2 Supervisor Staffly</Badge>
									<Badge color={(prainvoiceHeader && prainvoiceHeader?.invoice_company_status > 2) ? 'primary' : 'light'} className="me-1">3 Manager Staffly</Badge>
									<Badge color={(prainvoiceHeader && prainvoiceHeader?.invoice_company_status > 3) ? 'primary' : 'light'} className="me-1">4 Supervisor {prainvoiceHeader && prainvoiceHeader?.company_name}</Badge>
									<Badge color={(prainvoiceHeader && prainvoiceHeader?.invoice_company_status > 4) ? 'primary' : 'light'} className="me-1">5 Manager {prainvoiceHeader && prainvoiceHeader?.company_name}</Badge>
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
								{prainvoiceHeader && (
									<>
										<div className="toggle-expand-content" >
											<ul className="nk-block-tools g-3">
												{isOnProgressWorker ? (
													<li>
														<div className="w-250px d-flex flex-column">
															<span>{progressText} {otherJobs > 0 ? `${otherJobs} Process` : progress != 0 && `(${progress}%)`} </span>
															<Progress striped animated value={progress} className="progress-lg bg-light">
															</Progress>
														</div>
													</li>
												) : (
													<>
														{prainvoiceHeader.invoice_company_status == 0 && (
															<>
																{/* Operator / Supervisor Stage */}
																{prainvoiceHeader.invoice_company_total_employee != prainvoiceHeader?.invoice_company_total_done && canAccess('pra_invoice_edit') && (
																	<li>
																		<Link tag="a" className="btn btn-primary" onClick={handleGenerate}>
																			{isLoadingGenerate ? <Spinner color="dark" size='sm' /> : 'Generate'}
																		</Link>
																	</li>
																)}
																{['supervisor', 'operator'].includes(user.user_role) && prainvoiceHeader.invoice_company_total_employee == prainvoiceHeader?.invoice_company_total_done && canAccess('pra_invoice_publish') && (
																	<li onClick={() => handlePublish()}>
																		<Link tag="a" className="btn btn-success" onClick={(e) => {
																			e.preventDefault();
																		}}>
																			{isLoadingApproval.publish ? <Spinner color="dark" size='sm' /> : 'Publish'}
																		</Link>
																	</li>
																)}
															</>
														)}

														{user.user_role == 'manager' && (
															<li>
																<Link tag="a" className="btn btn-danger" onClick={(e) => {
																	e.preventDefault();
																	!isLoadingDelete && handleDelete(true);
																}}>
																	{isLoadingDelete ? <Spinner color="dark" size='sm' /> : 'Delete Prainvoice'}
																</Link>
															</li>
														)}

														{prainvoiceHeader.invoice_company_total_employee == prainvoiceHeader?.invoice_company_total_done && (
															<li>
																<Link tag="a" className="btn btn-light" onClick={(e) => {
																	e.preventDefault();
																	setModalImport(true);
																}}>
																	{isLoadingUpload ? <Spinner color="dark" size='sm' /> : 'Update Item'}
																</Link>
															</li>
														)}

														{/* Supervisor Stage */}
														{(user.user_role == 'supervisor' && prainvoiceHeader.invoice_company_status == 1) && canAccess('pra_invoice_publish') && (
															<li onClick={() => handleChecked()}>
																<Link tag="a" className="btn btn-success" onClick={(e) => {
																	e.preventDefault();
																}}>
																	{isLoadingApproval.checked ? <Spinner color="dark" size='sm' /> : 'Publish'}
																</Link>
															</li>
														)}

														{/* Manager Stage */}
														{(user.user_role == 'manager' && prainvoiceHeader.invoice_company_status == 2) && canAccess('pra_invoice_approve') && (
															<li onClick={() => handleApprove()}>
																<Link tag="a" className="btn btn-success" onClick={(e) => {
																	e.preventDefault();
																}}>
																	{isLoadingApproval.approve ? <Spinner color="dark" size='sm' /> : 'Approve'}
																</Link>
															</li>
														)}

														{/* Approved Stage */}
														{(prainvoiceHeader.invoice_company_status == 5 && user.user_role == 'supervisor' && !prainvoiceHeader.invoice_created) && canAccess('invoice_add') && (
															<li onClick={() => handleCreateInvoice()}>
																<Link tag="a" className="btn btn-success" onClick={(e) => {
																	e.preventDefault();
																}}>
																	{isLoadingCreate ? <Spinner color="dark" size='sm' /> : 'Create Invoice'}
																</Link>
															</li>
														)}
													</>
												)}
											</ul>
										</div>
									</>
								)}

							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>


				<Block>
					{(prainvoiceHeader != null) ? (
						<>
							<DataTable className="">
								<div className="card-inner">
									<Row>
										<Col md="3">
											<small className="tb-head">COMPANY</small>
											<h5>{prainvoiceHeader.company_name}</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">PERIODE</small>
											<h5>{moment(`${prainvoiceHeader.invoice_company_year}-${prainvoiceHeader.invoice_company_month}-01`, 'YYYY-MM-DD').format('MMMM YYYY')}</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">ATTENDANCE</small>
											<h5>
												<span>{moment(prainvoiceHeader.invoice_company_att_start).format('DD MMM YYYY')}</span>
												{' '} - {' '}
												<span>{moment(prainvoiceHeader.invoice_company_att_end).format('DD MMM YYYY')}</span>
											</h5>
										</Col>
										<Col md="3">
											<small className="tb-head">TOTAL EMPLOYEE</small>
											<h5>
												<span>
													{prainvoiceHeader.invoice_company_total_employee}
												</span>
												{prainvoiceHeader.invoice_company_total_done > 0 ? <span>
													{` / ${prainvoiceHeader?.invoice_company_total_done}`}
												</span> : ''}
											</h5>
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
																{filterPos.length > 0 && (
																	<Button
																		color="danger"
																		outline
																		className="btn ms-1"
																		onClick={() => onFilterDropdownReset()}
																	>
																		Reset
																	</Button>
																)}
															</span>
														</div>
													</div>
												</li>
												<li>
													<UncontrolledDropdown disabled={isLoadingExport}>
														<DropdownToggle tag="a" className="btn btn-light">
															{isLoadingExport ? <Spinner color="dark" size='sm' /> : 'Export'}
														</DropdownToggle>
														<DropdownMenu end className="dropdown-menu-xs">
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
							{!isFetching && (
								<DataTable className="card-stretch is-compact mt-0 table-bordered table-payslip-summary">
									<DataTableBody>
										<DataTableHead>
											<DataTableRow size="lg" style={{ width: '1000px' }}>
												<span className="text-dark">Name / NIP</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="text-dark">Position</span>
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
											{prainvoiceHeader?.allowance.map((item, index) => (
												<DataTableRow size="sm" key={index}>
													<span className="text-black no-wrap">{item.invoice_template_name}</span>
												</DataTableRow>
											))}
											{prainvoiceHeader?.earning.map((item, index) => (
												<DataTableRow size="sm" key={index}>
													<span className="text-black no-wrap">{item.invoice_template_name}</span>
												</DataTableRow>
											))}
											<DataTableRow size="sm">
												<span className="text-black no-wrap">Rapel</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="text-black no-wrap">{prainvoiceHeader?.company_label_overtime}</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="text-black no-wrap">{prainvoiceHeader?.company_label_meal_overtime}</span>
											</DataTableRow>
											{prainvoiceHeader.company_absence_deduction_invoice == 1 && (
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
											{prainvoiceHeader?.insurance.map((item, index) => (
												<DataTableRow size="sm" key={index}>
													<span className="text-black no-wrap">{item.invoice_template_name}</span>
												</DataTableRow>
											))}
											<DataTableRow size="sm">
												<span className="text-black no-wrap">THR</span>
											</DataTableRow>
											{prainvoiceHeader?.tax_status == 1 && (
												<DataTableRow size="sm">
													<span className="text-black no-wrap">PPh 21</span>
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
										{prainvoicedetail?.docs?.map((item, pidx) => {
											return (
												<DataTableItem key={pidx}>
													<DataTableRow className="nk-tb-col-tool">
														<div className="d-flex justify-between">
															<div className="user-card">
																<UserAvatar
																	theme={item.avatarBg}
																	className="sq"
																	text={findUpper(item.employee_name)}
																	image={item.employee_image}
																></UserAvatar>
																<div className="user-name">
																	<span className="tb-lead">{item.employee_name}</span>
																	<span className="text-muted fw-normal">{item.employee_nip}</span>
																</div>
															</div>
														</div>
													</DataTableRow>
													<DataTableRow size="sm">
														<span className="text-dark">{item.position_name}</span>
													</DataTableRow>
													<DataTableRow size="sm">
														<span className="sub-text no-wrap">{item.company_group_name}</span>
													</DataTableRow>
													<DataTableRow size="sm">
														<span className="sub-text no-wrap">{item.branch_name}</span>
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
													{prainvoiceHeader.company_absence_deduction_invoice == 1 && (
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
													{prainvoiceHeader?.tax_status == 1 && (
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

									{prainvoicedetail?.docs?.length == 0 && <div className="card-inner py-2">
										<div className="text-center">
											<span className="text-silent">No Prainvoice generated</span>
										</div>
									</div>}
								</DataTable>
							)}
						</>
					) : (
						<div className="d-flex w-100 justify-content-center py-5">
							<Spinner color="dark" />
						</div>
					)}

					<div className="card-inner py-2">
						<div className="d-flex justify-between">
							{!isLoading && prainvoicedetail?.docs?.length > 0 && (
								<>
									<PaginationComponent
										itemPerPage={prainvoicedetail?.limit}
										totalItems={prainvoicedetail?.totalData}
										paginate={onPageChange}
										currentPage={currentPage}
									/>
									<div>
										<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (prainvoicedetail?.totalData) ? (prainvoicedetail?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(prainvoicedetail?.totalData ?? 0) : 0}</span>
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
					</div>
				</Block>

				<EarningModal
					modal={modalEarning.modal}
					defaultValue={modalEarning}
					closeModal={() => setModalEarning({ modal: false, id: null, earning: null })}
					onSubmit={handleEditEarning}
					isLoading={isLoadingEarning}
				/>

				<ImportModal
					id={id}
					modal={modalImport}
					formData={importData}
					setFormData={setImportData}
					deleteEarning={handleDeleteEarning}
					setModalEarning={setModalEarning}
					handleDeleteEarning={handleDeleteEarning}
					closeModal={() => {
						setImportData({
							form: 'import',
							earning: '',
							type: '',
							allowance: '',
							insurance: '',
							file: '',
						});
						setModalImport(false)
					}}
					onSubmit={handleImport}
					deductionInvoice={prainvoiceHeader?.company_absence_deduction_invoice}
					isLoading={isLoadingUpload}
				/>

				{/* <ToastProcess /> */}
			</Content>
		</React.Fragment >
	) : (
		<AccessDenied />
	);
};
export default PrainvoiceView;
