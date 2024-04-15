import React, { forwardRef, useEffect, useMemo, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2"
import { debounce } from 'lodash';
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Shift from "./shift/Index";
import ModalEdit from "./ModalEdit";
import ModalEmployee from "./ModalEmployee";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import EmptyIcon from '../../../assets/svgs/empty.svg?react';
import { findUpper, getAllDatesInMonth } from "../../../utils/Utils";
import { useScheduleAssignMutation, useScheduleDeleteMutation, useScheduleExportCsvMutation, useScheduleExportExcelMutation, useScheduleListQuery } from "./scheduleApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, UserAvatar } from "../../../components/Component";

import "./index.css";
import download from "downloadjs";

const ExampleCustomInput = forwardRef(({ value, onClick, onChange }, ref) => (
	<div onClick={onClick} ref={ref}>
		<div className="form-icon form-icon-left">
			<Icon name="calendar"></Icon>
		</div>
		<input className="form-control date-picker text-center" type="text" value={value} onChange={onChange} />
	</div>
));

const ScheduleList = () => {
	const title = 'Schedule';

	const [scheduleCheckboxes, setScheduleCheckboxes] = useState([]);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [isLoadingDelete, setIsLoadingDelete] = useState(false);
	const [modal, setModal] = useState(false);
	const [month, setMonth] = useState(new Date());
	const [dates] = useState(getAllDatesInMonth(moment(month).year(), moment(month).format('MM')));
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

	const [deleteScheduleApi] = useScheduleDeleteMutation();
	const [assignScheduleApi] = useScheduleAssignMutation();
	const [exportExcelScheduleApi] = useScheduleExportExcelMutation();
	const [exportCsvScheduleApi] = useScheduleExportCsvMutation();
	const { data: schedules, isLoading, refetch } = useScheduleListQuery({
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

	const deleteSchedule = () => {
		Swal.fire({
			title: `Delete Schedules?`,
			text: "You won't be able to revert this action",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, delete`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingDelete(true);

					await deleteScheduleApi({
						month: moment(month).format('MM'),
						year: moment(month).year(),
						employees: scheduleCheckboxes,
					}).unwrap();

					setAlert({
						open: true,
						message: 'Schedule Has Been Deleted',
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
					setIsLoadingDelete(false);
					handleCloseModal();
				}
			}
		});
	}

	const onScheduleCheckboxAll = () => {
		const allSchedChecked = scheduleCheckboxes.length === schedules?.length;
		const schedChecked = allSchedChecked ? [] : schedules?.map((data) => data.employee_id);
		setScheduleCheckboxes(schedChecked);
	};

	const onScheduleCheckboxSingle = (value) => {
		const isSchedChecked = scheduleCheckboxes.includes(value);
		const updatedSchedCheckboxes = isSchedChecked
			? scheduleCheckboxes.filter((id) => id !== value)
			: [...scheduleCheckboxes, value];
		setScheduleCheckboxes(updatedSchedCheckboxes);
	};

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
							<ul className="nk-block-tools g-3">
								<li className="nk-block-tools-opt">
									<DatePicker
										selected={month}
										onChange={(date) => setMonth(date)}
										dateFormat="MMMM yyyy"
										showMonthYearPicker
										showFullMonthYearPicker
										customInput={<ExampleCustomInput />}
										className="form-control date-picker text-center fw-bold"
									/>
								</li>
							</ul>
						</BlockHeadContent>
						<BlockHeadContent>
							<ul className="nk-block-tools g-3">
								<li className="nk-block-tools-opt">
									<Button color="light" className="btn-text" onClick={() => {
										toggle("shift");
									}}>
										Manage Shift
									</Button>
								</li>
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
				{isLoading ? (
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
													{scheduleCheckboxes.length > 0 && (
														<ul className="nk-block-tools g-3">
															<li>
																<a
																	href="#export"
																	onClick={(e) => {
																		e.preventDefault();
																		deleteSchedule()
																	}}
																	className="btn btn-outline-light"
																>
																	<Icon name="trash" />
																</a>
															</li>
														</ul>
													)}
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
														<li>
															<UncontrolledDropdown>
																<DropdownToggle tag="a" className="btn btn-light" disabled={isLoadingExport}>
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
														<div className="custom-control custom-control-sm custom-checkbox notext me-2">
															<input
																type="checkbox"
																className="custom-control-input"
																id="sid"
																onChange={() => onScheduleCheckboxAll()}
															/>
															<label className="custom-control-label" htmlFor="sid"></label>
														</div>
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
																<div className="custom-control custom-control-sm custom-checkbox notext me-2">
																	<input
																		type="checkbox"
																		className="custom-control-input"
																		defaultChecked={scheduleCheckboxes.includes(item.employee_id)}
																		id={item.employee_id}
																		key={Math.random()}
																		onChange={() => onScheduleCheckboxSingle(item.employee_id)}
																	/>
																	<label className="custom-control-label" htmlFor={item.employee_id}></label>
																</div>
																<UserAvatar
																	theme={item.avatarBg}
																	className="sm"
																	text={findUpper(item.employee_name)}
																	image={item.image}
																/>
																<div className="user-name">
																	<span className="tb-lead">{item.employee_name}</span>
																	<span className="text-muted fw-normal">{item.position_name}</span>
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
																					<Link onClick={(ev) => handleEditScheduleClick(ev, item, schedule, { label: 'Shift', value: 1 })}>
																						<div className="alert alert-pro alert-primary px-2 w-150">
																							<strong>{moment(schedule.shift_start, 'HH:mm:ss').format('HH:mm')} - {moment(schedule.shift_end, 'HH:mm:ss').format('HH:mm')}</strong>
																							<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small>{schedule.shift_name}</small></div>
																						</div>
																					</Link>
																				);
																			case 'holiday':
																				return (
																					<Link onClick={(ev) => handleEditScheduleClick(ev, item, schedule, { value: 0, label: 'Day Off' })}>
																						<div className="alert alert-fill alert-light px-2 w-150 text-center">
																							<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small>Day Off</small></div>
																						</div>
																					</Link>
																				);
																			case 'permit':
																				return (
																					<div className="alert alert-fill alert-light px-2 w-150">
																						<strong>00.00 - 00.00</strong>
																						<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small>On Permit</small></div>
																					</div>
																				);
																			case 'leave':
																				return (
																					<div className="alert alert-fill alert-light px-2 w-150">
																						<strong>00.00 - 00.00</strong>
																						<div style={{ lineHeight: 1, textOverflow: 'ellipsis', overflow: 'hidden' }}><small>On Leave</small></div>
																					</div>
																				);
																			default:
																				return (
																					<Link onClick={(ev) => handleEditScheduleClick(ev, item, schedule, { value: 2, label: 'Default Company' })}>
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
										<BlockContent className="flex-shrink-0">
											<Button color="white" onClick={() => { toggle("add") }} outline className="btn-outline-primary btn-dim">
												Add Employee
											</Button>
										</BlockContent>
									</div>
								</Block>
							</>
						)}
					</Block>
				)}

				<Shift open={view.shift} refetch={refetch} />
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
	);
};
export default ScheduleList;
