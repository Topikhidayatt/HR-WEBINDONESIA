import React, { forwardRef, useEffect, useMemo, useState } from "react";

import moment from "moment";
import { DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import CreateReport from "./CreateReport";
import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { formatNumber } from "@utils/Utils";
import EmptyIcon from '../../../../assets/svgs/empty.svg?react';
import { PaginationComponent } from "@components/Component";
import { useReportAttendanceExportCsvMutation, useReportAttendanceExportExcelMutation, useReportAttendanceViewMutation } from "./reportAttendanceApi";
import { Block, BlockBetween, BlockContent, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, UserAvatar } from "@components/Component";

import "./index.css";
import download from "downloadjs";
import { formatTime } from "../../../../utils/helpers";

const ReportAttendance = () => {
	const title = 'Attendance Report';

	const [reportList, setReportList] = useState(false);
	const [employees, setEmployees] = useState([]);
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [isReportSend, setIsReportSend] = useState(false);
	const [modal, setModal] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [view, setView] = useState({ edit: false, add: false, details: false });
	const [formData, setFormData] = useState({
		startDate: '',
		endDate: '',
		company: null,
		group: null,
		branch: [],
		position: [],
		employee: [],
	});

	const [exportExcelReportAttendanceApi] = useReportAttendanceExportExcelMutation();
	const [exportCsvReportAttendanceApi] = useReportAttendanceExportCsvMutation();
	const [reportAttendanceApi, { isFetching }] = useReportAttendanceViewMutation();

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
			})
		} finally {
			setIsLoadingExport(false);
		}
	}

	const onFilterApplied = async () => {
		try {
			setIsLoadingData(true);

			const body = {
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
					page: currentPage,
					limit: itemPerPage,
				},
				body,
			}).unwrap();

			setEmployees(attendances)
			setIsReportSend(true);
		} catch (err) {
			setAlert({
				open: true,
				message: err?.data?.data ?? err.message,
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

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		onFilterApplied();
	};

	const MinToHours = ({minutes}) => {
		// Calculate hours and remaining minutes
		const intMinutes = parseInt(minutes);
		const hours = Math.floor(intMinutes / 60);
		const remainingMinutes = intMinutes % 60;
	  
		// Format the result into a string
		let formattedResult = intMinutes;
		if(intMinutes > 60) {
			formattedResult = `${hours} hours ${remainingMinutes} minutes`;
		} else if(intMinutes > 0) {
			formattedResult = `${remainingMinutes} minutes`;
		}
	  
		return (
		  <span>
			{formattedResult}
		  </span>
		);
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
												<Button className="btn-primary btn-sm" onClick={() => toggle('add')}>Filter</Button>
											</div>
										</div>
									</div>
								</div>
								
								<DataTable className="table-schedule mt-0">
									<DataTableBody compact>
										<DataTableHead>
											<DataTableRow size="md">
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
												<span className="sub-text">Branch</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text">Present</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text nowrap">Present %</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text">Late</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text nowrap">Late %</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text">Overtime</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text nowrap">Efective Hours</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text">Leave</span>
											</DataTableRow>
											<DataTableRow size="sm">
												<span className="sub-text nowrap">Day Off</span>
											</DataTableRow>
										</DataTableHead>
										{!isFetching && employees?.values?.map((item) => {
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
														<span className="tb-lead nowrap">{item.branch_name}</span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap">{item.total_present}</span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap">{parseFloat(item.percentage_present).toFixed(1)}</span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap">{formatTime(item.total_late)}</span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap">{formatTime(item.total_overtime)}</span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap"><MinToHours minutes={item.total_effective_hours} /></span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap">{item.total_leave}</span>
													</DataTableRow>
													<DataTableRow>
														<span className="tb-lead nowrap">{item.total_holiday}</span>
													</DataTableRow>
												</DataTableItem>
											)}
										)}
									</DataTableBody>
									<div className="card-inner py-2">
										<div className="text-center">
											{isFetching && <Spinner />}
											{employees?.values?.length == 0 && <span className="text-silent">No employee found</span>}
										</div>
									</div>
								</DataTable>

								<div className="mt-4 d-flex justify-between">
									{employees?.values?.length > 0 && (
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
