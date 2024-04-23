import React, { forwardRef, useEffect, useMemo, useState } from "react";

import moment from "moment";
import Swal from "sweetalert2"
import { debounce } from 'lodash';
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import { employeeCols } from "../columns";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ColumnList from "./ColumnList";
import CreateReport from "./CreateReport";
import Head from "../../../../layout/head/Head";
import Content from "../../../../layout/content/Content";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { findUpper, getAllDatesInMonth } from "../../../../utils/Utils";
import { useScheduleAssignMutation, useScheduleDeleteMutation, useScheduleExportCsvMutation, useScheduleExportExcelMutation, useScheduleListQuery } from "./scheduleApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, UserAvatar } from "../../../../components/Component";

import "./index.css";
import download from "downloadjs";

const ReportEmployee = () => {
	const title = 'Employee Report';

	const [reportList, setReportList] = useState(false);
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
		columns: []
	});
	const [columns, setColumns] = useState(employeeCols.filter(col => col.field))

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
	}, [alert, reportList]);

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

					await assignScheduleApi({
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
		const allSchedChecked = scheduleCheckboxes.length === schedules?.docs?.length;
		const schedChecked = allSchedChecked ? [] : schedules?.docs?.map((data) => data.employee_id);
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
			columns: type === "columns" ? true : false,
			add: type === "add" ? true : false,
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

	const memoizedResult = useMemo((index) => {
		return isLoading ? (
			<div className="text-center py-5" key={index}>
				<Spinner color="dark" />
			</div>
		) : (
			<Block key={index}>
				{reportList ? (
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
											</ul>
										</div>
										<div className="card-tools">
											<Button className="btn-icon btn-trigger" onClick={() => toggle('columns')}><Icon name="view-col" /></Button>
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
												</div>
											</div>
										</DataTableRow>
										{columns?.map((item, idx) => (
											<DataTableRow size="sm" key={idx}>
												<span className="text-black fw-bold no-wrap">{item.name}</span>
											</DataTableRow>
										))}
									</DataTableHead>
									{/*Head*/}
									{schedules?.docs?.map((item, scidx) => {
										return (
											<DataTableItem key={scidx}>
												<DataTableRow>
													<span className="tb-lead no-wrap">{item.employee_name}</span>
												</DataTableRow>
												{columns?.map((item, idx) => (
													<>
														<DataTableRow size="lg" key={idx}>
															<span className="tb-lead no-wrap">Test Data</span>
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
										<h5>Create your Report!</h5>
										<p className="text-soft">
											Create employee report.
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
		);
	}, [schedules, isLoading, reportList]);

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
							{reportList && (
								<ul className="nk-block-tools g-3">
									<li className="nk-block-tools-opt">
										<Button color="primary" className="btn-text" onClick={() => {
											toggle("add");
										}}>
											Create Report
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

				{memoizedResult}

				<CreateReport
					open={view.add}
					month={moment(month).format('MM')}
					year={moment(month).year()}
					refetch={refetch}
					toggle={toggle}
					alert={setAlert}
					setReportList={setReportList}
				/>
				<ColumnList
					open={view.columns}
					toggle={toggle}
					columns={employeeCols}
					formData={formData}
					setFormData={setFormData}
				/>
				{(view.add || view.columns) && <div className="toggle-overlay" onClick={toggle}></div>}
			</Content>
		</React.Fragment >
	);
};
export default ReportEmployee;
