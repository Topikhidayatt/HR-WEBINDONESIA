import React, { useEffect, useMemo, useRef, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
import download from "downloadjs";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import { useSelector } from "react-redux";
import { DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { findUpper, getAllDatesInMonth } from "@utils/utils";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, UserAvatar } from "@components/Component";

import Shift from "./shift/Index";
import ModalEdit from "./ModalEdit";
import ImportModal from "./ImportModal";
import ModalEmployee from "./ModalEmployee";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { memoizedUserSelector, selectCurrentToken } from "../../../store/reducers/authSlice";
import { useScheduleAssignMutation, useScheduleExportCsvMutation, useScheduleExportExcelMutation, useScheduleImportMutation, useScheduleListQuery } from "./scheduleApi";

import "./index.css";

const ScheduleList = () => {
	const title = 'Schedule';
	const user = useSelector(memoizedUserSelector);
	const token = useSelector(selectCurrentToken);
	const { canAccess } = useAccess();

	const [isOnProgressWorker, setIsOnProgressWorker] = useState(false);
	const [progressText, setProgressText] = useState('Waiting');
	const [progress, setProgress] = useState(0);
	const [otherJobs, setOtherJobs] = useState(0);
	const [isLoadingUpload, setIsLoadingUpload] = useState(false);
	const [modalImport, setModalImport] = useState(false);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [modal, setModal] = useState(false);
	const [month, setMonth] = useState(new Date());
	const [dates, setDates] = useState(getAllDatesInMonth(moment(month).year(), moment(month).format('MM')));
	const [filterSearch, setFilterSearch] = useState("");
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ edit: false, add: false, details: false });
	const [formData, setFormData] = useState({
		date: new Date(),
		name: '',
		position: '',
		workday: null,
		shift: null,
	});
	const [importData, setImportData] = useState({
		file: ''
	});

	const [assignScheduleApi] = useScheduleAssignMutation();
	const [importScheduleApi] = useScheduleImportMutation();
	const [exportExcelScheduleApi] = useScheduleExportExcelMutation();
	const [exportCsvScheduleApi] = useScheduleExportCsvMutation();
	const { data: schedules, isLoading, isFetching, refetch } = useScheduleListQuery({
		month: moment(month).format('MM'),
		year: moment(month).year(),
		search: filterSearch
	});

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

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		setDates(getAllDatesInMonth(moment(month).year(), moment(month).format('MM')))
	}, [month]);

	useEffect(() => {
		const retryTimeoutRef = { current: null };
		const sseRef = { current: null };

		function connectSSE(retryCount = 0) {
			const sse = new EventSource(
				`${import.meta.env.VITE_API_URL}/api/v1/regional/schedule/${user.branch_id}/process`,
				{
					withCredentials: true,
					authorizationHeader: `Bearer ${token}`,
				}
			);

			sseRef.current = sse; // simpan SSE terbaru

			async function getRealtimeData(data) {
				if (data.totalDone === 0 && data.totalProcess === 0) {
					if (isOnProgressWorker) {
						await refetch();
					}
					setProgress(0);
					setIsOnProgressWorker(false);
				} else {
					setIsOnProgressWorker(true);

					if (data.totalDone === 1) setProgressText('Finalizing');
					else if (data.totalDone !== data.totalProcess) {
						setOtherJobs(0);
						setProgressText('Processing');
					} else {
						if (data.otherJobs > 0) setOtherJobs(data.otherJobs);
						setProgressText('Waiting');
					}

					const totalDone = data.totalDone || 0;
					const totalProcess = data.totalProcess || 0;

					const percentage = totalProcess === 0 ? 0 : (totalDone / totalProcess) * 100;
					setProgress(percentage.toFixed(1));
				}
			}

			sse.onmessage = async (event) => await getRealtimeData(JSON.parse(event.data));

			sse.onerror = () => {
				console.error('SSE disconnected, retrying...');
				sse.close();

				const delay = Math.min(1000 * 2 ** retryCount, 30000);
				retryTimeoutRef.current = setTimeout(() => {
					connectSSE(retryCount + 1);
				}, delay);
			};
		}

		connectSSE();

		return () => {
			// Tutup koneksi SSE terakhir saat unmount
			if (sseRef.current) sseRef.current.close();
			if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current);
		};
	}, []); // dependency kosong => connect hanya sekali

	// toggle function to view product details
	const toggle = (type) => {
		setView({
			edit: type === "edit" ? true : false,
			add: type === "add" ? true : false,
			shift: type === "shift" ? true : false,
		});
	};

	const handleEditScheduleClick = (ev, item, schedule, workday) => {
		ev.preventDefault();
		setFormData({
			id: item.employee_id,
			date: moment(schedule.schedule_date).format('dddd, DD MMMM Y'),
			name: item.employee_name,
			position: item.position_name,
			shift: schedule.shift_id ? { label: `${schedule.shift_name} (${moment(schedule.shift_start, 'HH:mm:ss').format('HH:mm A')} - ${moment(schedule.shift_end, 'HH:mm:ss').format('HH:mm A')})`, value: schedule.shift_id } : '',
			workday,
		});
		setModal(true);
	}

	const handleEditScheduleSubmit = async (submitData) => {
		try {
			setIsLoadingData(true);

			await assignScheduleApi({
				id: formData.id,
				body: {
					workday: submitData.workday.value,
					shift: submitData.shift ? submitData.shift.value : null,
					date: moment(submitData.date, 'dddd, DD MMMM Y').format('Y-MM-DD'),
				},
			}).unwrap();

			setAlert({
				open: true,
				message: 'Schedule Has Been Assigned',
				type: 'success',
			})
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			await refetch();
			setIsLoadingData(false);
			handleCloseModal();
		}
	}

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			if (type == 'excel') {
				const { data } = await exportExcelScheduleApi({
					month: moment(month).format('MM'),
					year: moment(month).year(),
					search: filterSearch
				});

				download(data, 'schedule.xlsx');
			} else {
				const { data } = await exportCsvScheduleApi({
					month: moment(month).format('MM'),
					year: moment(month).year(),
					search: filterSearch
				});
				download(data, 'schedule.csv');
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

	const handleCloseModal = () => {
		setModal(false);
	}

	const handleImport = async (submitData) => {

		setIsLoadingUpload(true);

		try {
			const formValues = new FormData();
			formValues.append('file', submitData.file);

			await importScheduleApi(formValues).unwrap();
			setIsOnProgressWorker(true);
			setProgress(0);
			setProgressText('Waiting');
			setModalImport(false);
			setAlert({
				open: true,
				message: `Schedule import has been scheduled`,
				type: 'success',
			});
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			setModalImport(false);
			setIsLoadingUpload(false);
		}
	}

	const memoizedResult = useMemo(() => {
		return isFetching ? (
			<div className="text-center py-5">
				<Spinner color="dark" />
			</div>
		) : (
			<Block>
				{schedules?.totalOpenShift > 0 ? (
					<>
						<div className="card-stretch">
							<div className="card card-bordered border-bottom-0">
								<div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
									<div className="card-title-group mx-1">
										<div className="card-tools">
										</div>
										<div className="card-tools">
											<ul className="nk-block-tools g-3">
												<li>
													<div className="form-control-wrap">
														<div className="form-icon form-icon-right">
															<Icon name="search"></Icon>
														</div>
														<input
															readOnly={isOnProgressWorker}
															type="text"
															className="form-control"
															id="default-04"
															placeholder="Search Name or NIP"
															onChange={filterSeachChanges}
														/>
													</div>
												</li>
												<li>
													<UncontrolledDropdown>
														<DropdownToggle tag="a" className="btn btn-light" disabled={isLoadingExport || isOnProgressWorker}>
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
												{schedules?.totalEmployeeToGenerate > 0 && (
													<li className="nk-block-tools-opt">
														<Button color="primary" className="btn-text" onClick={() => {
															toggle("add");
														}}>
															Add Employee
														</Button>
													</li>
												)}
											</ul>
										</div>
									</div>
								</div>
							</div>
							<DataTable className="table-schedule mt-0">
								<DataTableBody compact>
									<DataTableHead>
										<DataTableRow size="sm">
											<div className="d-flex align-center">
												<div className="ms-1">
													<span className="text-black fw-bold no-wrap">Employee Name</span>
													<span className="sub-text">Position</span>
												</div>
											</div>
										</DataTableRow>
										{dates.map((date, idx) => (
											<DataTableRow size="sm" key={idx}>
												<span className="text-black fw-bold no-wrap">{moment(date).format('DD dddd')}</span>
												<span className="sub-text">{moment(date).format('MMM YYYY')}</span>
											</DataTableRow>
										))}
									</DataTableHead>
									{/*Head*/}
									{schedules?.docs?.map((item) => {
										return (
											<DataTableItem key={item.employee_id}>
												<DataTableRow>
													<div className="user-card">
														<UserAvatar
															theme={item.avatarBg}
															className="sq"
															text={findUpper(item.employee_name)}
															image={item.employee_image}
														/>
														<div className="user-name">
															<span className="tb-lead">{item.employee_name}</span>
															<span className="text-muted fw-normal no-wrap">{item.position_name}</span>
														</div>
													</div>
												</DataTableRow>
												{item.schedules.map((schedule) => (
													<>
														<DataTableRow size="lg" key={schedule.schedule_id}>
															{(() => {
																switch (schedule.schedule_type) {
																	case 'shift':
																		return (
																			<Link onClick={(ev) => canAccess('schedule_edit') && handleEditScheduleClick(ev, item, schedule, { label: 'Shift', value: 1 })}>
																				<div className="alert alert-pro alert-primary px-2 w-150">
																					<strong>{moment(schedule.shift_start, 'HH:mm:ss').format('HH:mm')} - {moment(schedule.shift_end, 'HH:mm:ss').format('HH:mm')}</strong>
																					<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small>{schedule.shift_name}</small></div>
																				</div>
																			</Link>
																		);
																	case 'holiday':
																		return (
																			<Link onClick={(ev) => canAccess('schedule_edit') && handleEditScheduleClick(ev, item, schedule, { value: 0, label: 'Day Off' })}>
																				<div className="alert alert-fill alert-light px-2 w-150 text-center">
																					<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small className="fw-bold">Day Off</small></div>
																				</div>
																			</Link>
																		);
																	case 'permit':
																		return (
																			<div className="alert alert-fill alert-info px-2 w-150 text-center">
																				<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small className="fw-bold">On Permit</small></div>
																			</div>
																		);
																	case 'leave':
																		return (
																			<div className="alert alert-fill alert-info px-2 w-150 text-center">
																				<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small className="fw-bold">On Leave</small></div>
																			</div>
																		);
																	default:
																		return (
																			<Link onClick={(ev) => canAccess('schedule_edit') && handleEditScheduleClick(ev, item, schedule, { value: 2, label: 'Default Company' })}>
																				<div className="alert alert-pro alert-dim alert-info px-2 w-150">
																					<strong>{schedule.shift_start} - {schedule.shift_end}</strong>
																					<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small>Default Company</small></div>
																				</div>
																			</Link>
																		);
																}
															})()}
														</DataTableRow >
													</>
												))}
											</DataTableItem>
										);
									})}
								</DataTableBody>
								{schedules?.docs.length == 0 && (
									<div className="card-inner text-center">
										<span className="text-silent">No employee found</span>
									</div>
								)}
							</DataTable>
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
									<div className="nk-block-content-head pb-4 px-lg-4 text-center">
										<h5>No Employee Open Shift!</h5>
										<p className="text-soft">
											Employee open shift not exist in this month
										</p>
									</div>
								</BlockContent>
								{canAccess('schedule_add') && (
									<BlockContent className="flex-shrink-0">
										<Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
											Add Employee
										</Button>
									</BlockContent>
								)}
							</div>
						</Block>
					</>
				)}
			</Block>
		);
	}, [schedules, isLoading]);

	return canAccess('schedule_view') ? (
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
							<ul className="nk-block-tools g-3">
								<li className="nk-block-tools-opt">
									<DatePicker
										selected={month}
										onChange={(date) => setMonth(date)}
										dateFormat="MMMM yyyy"
										showMonthYearPicker
										showFullMonthYearPicker
										disabled={isOnProgressWorker}
										className="form-control date-picker text-center fw-bold"
									/>
								</li>
							</ul>
						</BlockHeadContent>
						<BlockHeadContent>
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
										{canAccess('schedule_edit') && (
											<>
												<li className="nk-block-tools-opt">
													<Button color="light" className="btn-text" onClick={() => {
														setModalImport(true);
													}}>
														Import Schedule
													</Button>
												</li>
												<li className="nk-block-tools-opt">
													<Button color="primary" className="btn-text" onClick={() => {
														toggle("shift");
													}}>
														Manage Shift
													</Button>
												</li>
											</>
										)}
									</>
								)}

							</ul>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && (
						<UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>
					)}
				</BlockHead>

				{memoizedResult}

				<Shift open={view.shift} refetch={refetch} />
				<ImportModal
					month={moment(month).format('MM')}
					year={moment(month).year()}
					modal={modalImport}
					formData={importData}
					setFormData={setImportData}
					closeModal={() => {
						setImportData({
							file: '',
						});
						setModalImport(false)
					}}
					onSubmit={handleImport}
					isLoading={isLoadingUpload}
				/>

				<ModalEmployee
					open={view.add}
					month={moment(month).format('MM')}
					year={moment(month).year()}
					refetch={refetch}
					toggle={toggle}
					alert={setAlert}
				/>

				<ModalEdit
					modal={modal}
					isLoading={isLoadingData}
					formData={formData}
					onSubmit={handleEditScheduleSubmit}
					setFormData={setFormData}
					closeModal={handleCloseModal}
				/>

				{(view.add || view.shift) && <div className="toggle-overlay" onClick={toggle}></div>}
			</Content>
		</React.Fragment >
	) : (
		<AccessDenied />
	);
};
export default ScheduleList;
