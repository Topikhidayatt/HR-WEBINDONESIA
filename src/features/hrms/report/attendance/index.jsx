import React, { useEffect, useState } from "react";

import moment from "moment";
import download from "downloadjs";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import { formatNumber } from "@utils/utils";
import Content from "@layout/content/Content";
import { PaginationComponent } from "@components/Component";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon } from "@components/Component";

import CreateReport from "./CreateReport";
import { formatTime } from "../../../../utils/helpers";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { useReportAttendanceExportCsvMutation, useReportAttendanceExportExcelMutation, useReportAttendanceViewMutation } from "./reportAttendanceApi";

import "./index.css";

const ReportAttendance = () => {
	const title = 'Attendance Report';

	const [employees, setEmployees] = useState([]);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [isReportSend, setIsReportSend] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ edit: false, add: false, details: false });
	const [formData, setFormData] = useState({
		type: { label: 'Summary', value: 'summary' },
		periode: new Date(),
		startDate: moment().startOf('month').toDate(),
		endDate: moment().endOf('month').toDate(),
		company: null,
		group: null,
		branch: [],
		position: [],
		employee: [],
	});

	const [exportExcelReportAttendanceApi] = useReportAttendanceExportExcelMutation();
	const [exportCsvReportAttendanceApi] = useReportAttendanceExportCsvMutation();
	const [reportAttendanceApi] = useReportAttendanceViewMutation();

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
		if (employees?.totalData > 0) {
			onFilterApplied();
		}
	}, [currentPage, itemPerPage]);

	// toggle function to view product details
	const toggle = (type) => {
		setView({
			add: type === "add" ? true : false,
		});
	};

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			const body = {
				type: formData.type.value,
				periode: formData.periode != null ? moment(formData.periode, 'Y-MM-DD').format('Y-MM') : null,
				startDate: moment(formData.startDate).format('Y-MM-DD'),
				endDate: moment(formData.endDate).format('Y-MM-DD'),
				company: formData.company.value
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

			if (type == 'excel') {
				const { data } = await exportExcelReportAttendanceApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
				});
				download(data, 'employee-report.xlsx');
			} else {
				const { data } = await exportCsvReportAttendanceApi({
					filters: {
						page: currentPage,
						limit: itemPerPage,
					},
					body,
				});
				download(data, 'employee-report.csv');
			}

		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			});
		} finally {
			setIsLoadingExport(false);
		}
	}

	const onFilterApplied = async (_ = null, event = null, page = null) => {
		try {
			setIsLoadingData(true);

			const body = {
				type: formData.type.value,
				periode: formData.periode != null ? moment(formData.periode, 'Y-MM-DD').format('Y-MM') : null,
				startDate: moment(formData.startDate).format('Y-MM-DD'),
				endDate: moment(formData.endDate).format('Y-MM-DD'),
				company: formData.company.value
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

			const { data: attendances } = await reportAttendanceApi({
				filters: {
					page: page ?? currentPage,
					limit: itemPerPage,
				},
				body,
			}).unwrap();

			setEmployees(attendances)
			setIsReportSend(true);
		} catch (err) {
			setAlert({
				open: true,
				message: err?.data?.message ?? err.message,
				type: 'danger',
			})
			setIsReportSend(false);
		} finally {
			if (view.add) {
				toggle();
			}
			setIsLoadingData(false);
		}
	};

	const resetFilter = () => {
		setIsReportSend(false);
		setFormData({
			type: { label: 'Summary', value: 'summary' },
			periode: new Date(),
			startDate: moment().startOf('month').toDate(),
			endDate: moment().endOf('month').toDate(),
			company: null,
			group: null,
			branch: [],
			position: [],
			employee: [],
		});
	}

	const onPageChange = async (pageNumber) => {
		setCurrentPage(pageNumber);
	};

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
														<UncontrolledDropdown direction="up">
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
																	{formData.type.value == 'summary' && (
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
																	)}
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</li>
												</ul>
											</div>
										</div>
									</div>
								</div>
								{formData.type.value == 'summary' ? (
									<DataTable className="table-report-attendance mt-0">
										<DataTableBody compact>
											<DataTableHead>
												<DataTableRow size="md" className="tb-col-5 colspan">
													<span className="sub-text">Name</span>
												</DataTableRow>
												<DataTableRow>
													<span className="sub-text">NIP</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">Position</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">Company</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">Group</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">Branch</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Total Days</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Present (Days)</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Late (Days)</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text nowrap">Efective Hours</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text">Overtime</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Leave (Days)</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text no-wrap">Permit (Days)</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text nowrap">Present %</span>
												</DataTableRow>
												<DataTableRow size="sm">
													<span className="sub-text nowrap">Late %</span>
												</DataTableRow>
											</DataTableHead>
											{!isLoadingData && employees?.values?.map((item) => {
												return (
													<DataTableItem key={item.employee_id}>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.employee_name}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.employee_nip}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.position_name}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.company_name}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.company_group_name}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.branch_name}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{formatNumber(item.total_days)}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.total_present ?? 0}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.total_late ?? 0}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{formatTime(item.total_effective_hours)}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{formatTime(item.total_overtime)}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.total_leave ?? 0}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.total_permit ?? 0}</span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.percentage_present ?? 0} % </span>
														</DataTableRow>
														<DataTableRow>
															<span className="tb-lead nowrap">{item.percentage_late ?? 0} %</span>
														</DataTableRow>
													</DataTableItem>
												)
											})}
										</DataTableBody>
										<div className="card-inner py-2">
											<div className="text-center">
												{isLoadingData && <Spinner />}
												{employees?.values?.length == 0 && <span className="text-silent">No employee found</span>}
											</div>
										</div>
									</DataTable>
								) : (
									<>
										{!isLoadingData && employees.values.map((item) => (
											<div key={item.employee_nip}>
												<div className="card card-bordered border-bottom-0 mt-0">
													<div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
														<div className="card-title mb-0 text-center">
															<h5>{item.employee_name} - {item.employee_nip}</h5>
														</div>
													</div>
												</div>
												<DataTable className="table-report-attendance mt-0">
													<DataTableBody compact>
														<DataTableHead>
															<DataTableRow size="lg" className="text-center">
																<span className="text-black fw-bold no-wrap text-center">Date In</span>
															</DataTableRow>
															<DataTableRow size="lg" className="text-center">
																<span className="text-black fw-bold no-wrap text-center">Date Out</span>
															</DataTableRow>
															<DataTableRow size="lg" className="text-center">
																<span className="text-black fw-bold no-wrap text-center">Shift</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Schedule In</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Schedule Out</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Clock In</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Clock Out</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Present?</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Late?</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Overtime?</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Permit?</span>
															</DataTableRow>
															<DataTableRow size="sm" className="text-center">
																<span className="text-black fw-bold no-wrap">Input By</span>
															</DataTableRow>
														</DataTableHead>
														{item?.attendances?.map((item) => {
															let classRow = '';

															switch (item.shift_name) {
																case 'Day Off':
																	classRow = 'bg-light';
																	break;
																case 'On Permit':
																case 'On Leave':
																	classRow = 'bg-info';
																	break;
																default:
																	classRow = '';
																	break;
															}

															return (
																<DataTableItem key={item.attendance_id} className={classRow}>
																	<DataTableRow size="sm" className={classRow}>
																		<span className="tb-lead nowrap text-center fw-medium ">{moment(item.attendance_date).format('ddd, DD MMM Y')}</span>
																	</DataTableRow>
																	<DataTableRow size="sm" className={classRow}>
																		<span className="tb-lead nowrap text-center fw-medium ">{moment(item.attendance_date_out).format('ddd, DD MMM Y')}</span>
																	</DataTableRow>
																	<DataTableRow size="sm" className={classRow}>
																		<span className="tb-lead nowrap text-center fw-medium ">{item.shift_name}</span>
																	</DataTableRow>
																	<DataTableRow size="sm">
																		<span className="tb-lead nowrap text-center">{item.shift_in ? moment(item.shift_in, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
																	</DataTableRow>
																	<DataTableRow size="sm">
																		<span className="tb-lead nowrap text-center">{item.shift_out ? moment(item.shift_out, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
																	</DataTableRow>
																	<DataTableRow size="sm">
																		<span className="tb-lead nowrap text-center">{item.attendance_in ? moment(item.attendance_in, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
																	</DataTableRow>
																	<DataTableRow size="sm">
																		<span className="tb-lead nowrap text-center">{item.attendance_out ? moment(item.attendance_out, 'HH:mm:ss').format('hh:mm A') : '-'}</span>
																		{item.shift_overnight == 1 && (
																			<small className="tb-lead text-muted nowrap text-center">(Overnight)</small>
																		)}
																	</DataTableRow>
																	<DataTableRow size="sm">
																		{item.attendance_present == 1 && (
																			<span className="tb-lead nowrap text-center fs-5">
																				<Icon name="check-circle" />
																			</span>
																		)}
																	</DataTableRow>
																	<DataTableRow size="sm">
																		<span className="tb-lead nowrap text-center">{item.attendance_late > 0 ? formatTime(item.attendance_late) : ''}</span>
																	</DataTableRow>
																	<DataTableRow size="sm">
																		{item.attendance_overtime == 1 && (
																			<span className="tb-lead nowrap text-center fs-5">
																				<Icon name="check-circle" />
																			</span>
																		)}
																	</DataTableRow>
																	<DataTableRow size="sm">
																		{item.attendance_permit == 1 && (
																			<span className="tb-lead nowrap text-center fs-5">
																				<Icon name="check-circle" />
																			</span>
																		)}
																	</DataTableRow>
																	<DataTableRow size="sm text-center">
																		{item.attendance_present == 1 && (
																			<>
																				{item.attendance_checkin_latitude != null ? (
																					<Badge color="info">Employee</Badge>
																				) : (
																					<Badge color="light">Admin</Badge>
																				)}
																			</>
																		)}
																	</DataTableRow>
																</DataTableItem>
															);
														})}
													</DataTableBody>
												</DataTable>
											</div>
										))}
										<div className="card pt-0 mt-0 card-bordered">
											<div className="card-inner py-2">
												<div className="text-center">
													{isLoadingData && <Spinner />}
													{employees?.values?.length == 0 && <span className="text-silent">No employee found</span>}
												</div>
											</div>
										</div>
									</>
								)}

								<div className="mt-4 d-flex justify-between">
									{employees?.values?.length > 0 && employees?.totalPage > 1 && (
										<>
											<PaginationComponent
												itemPerPage={employees.limit}
												totalItems={employees.totalData}
												paginate={onPageChange}
												currentPage={currentPage}
											/>
											<div>
												<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? formatNumber(employees?.totalData) : (itemPerPage * currentPage)} from {formatNumber(employees?.totalData ?? 0)}</span>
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
																		setItemPerPage(20);
																		onPageChange(1);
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
																		setItemPerPage(100);
																		onPageChange(1);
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
												Create attendance report.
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
					toggle={toggle}
					alert={setAlert}
					formData={formData}
					setFormData={setFormData}
					isLoading={isLoadingData}
					onSubmit={onFilterApplied}
				/>
				{view.add && <div className="toggle-overlay" onClick={toggle}></div>}
			</Content>
		</React.Fragment >
	);
};
export default ReportAttendance;
