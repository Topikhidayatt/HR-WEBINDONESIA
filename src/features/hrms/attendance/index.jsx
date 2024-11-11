import React, { useEffect, useMemo, useState } from "react";

import moment from 'moment';
import download from 'downloadjs';
import { debounce } from 'lodash';
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ModalView from "./viewModal";
import Head from "../../../layout/head/Head";
import { formatTime } from "../../../utils/helpers";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useAttendanceExportCsvMutation, useAttendanceExportExcelMutation, useLazyAttendanceListQuery } from "./attendanceApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const AttendanceList = () => {
	const title = 'Attendance';
	const { canAccess } = useAccess();

	const [isLoading, setIsLoading] = useState(false);
	const [attendances, setAttendances] = useState([]);
	const [branches, setBranches] = useState([]);
	const [companies, setCompanies] = useState([]);
	const [filterCompTemp, setFilterCompTemp] = useState(null);
	const [filterComp, setFilterComp] = useState(null);
	const [filterBranchTemp, setFilterBranchTemp] = useState(null);
	const [filterBranch, setFilterBranch] = useState(null);
	const [filterSearch, setFilterSearch] = useState("");
	const [filterDate, setFilterDate] = useState(new Date());
	const [modalView, setModalView] = useState(false);
	const [selectedRow, setSelectedRow] = useState({});
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})

	// API
	const { data } = useCompanyMiscListQuery();
	const [getAttendanceApi, { isFetching }] = useLazyAttendanceListQuery();
	const [exportCsvApi] = useAttendanceExportCsvMutation();
	const [exportExcelApi] = useAttendanceExportExcelMutation();

	useEffect(() => {
		if (data) {
			setCompanies(data);
		}
	}, [data]);

	useEffect(() => {
		if (companies.length > 0) {
			const company = companies.find((item) => item.company_id == 9);
			if (company) {
				setFilterCompTemp({ label: company.company_name, value: company.company_id, branches: company.branches });
				setFilterComp({ label: company.company_name, value: company.company_id, branches: company.branches });

				const branch = company.branches.find((item) => item.branch_id == 117);
				setBranches(company.branches);
				setFilterBranchTemp({ label: branch.branch_name, value: branch.branch_id });
				setFilterBranch({ label: branch.branch_name, value: branch.branch_id });
			}
		}
	}, [companies]);

	useEffect(() => {
		if (filterBranch) {
			getDataAttendance();
		}
	}, [filterBranch, currentPage, itemPerPage, filterSearch, filterDate]);

	const filterSearchChanges = useMemo(() => {
		return debounce((e) => {
			setFilterSearch(e.target.value);
		}, 300);
	}, []);


	const getDataAttendance = async () => {
		try {
			setIsLoading(true);
			const response = await getAttendanceApi({
				page: currentPage,
				limit: itemPerPage,
				date: moment(filterDate).format('YYYY-MM-DD'),
				company: filterComp.value,
				branch: filterBranch.value,
				search: filterSearch
			}).unwrap();
			setAttendances(response);
		} catch (error) {
			console.log('ERROR DISINI');
			setAlert({
				open: true,
				message: error?.data?.message || error.message,
				type: 'danger',
			})
		} finally {
			setIsLoading(false);
		}
	}

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			if (type == 'excel') {
				const { data } = await exportExcelApi({
					date: moment(filterDate).format('YYYY-MM-DD'),
					company: filterComp.value,
					branch: filterBranch.value,
					search: filterSearch
				});
				download(data, 'attendance.xlsx');
			} else {
				const { data } = await exportCsvApi({
					date: moment(filterDate).format('YYYY-MM-DD'),
					company: filterComp.value,
					branch: filterBranch.value,
					search: filterSearch
				});
				download(data, 'attendance.csv');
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

	const onFilterApply = async () => {
		setFilterBranch(filterBranchTemp);
		setFilterComp(filterCompTemp);
	}

	const onFilterReset = () => {
		setFilterBranch(null);
		setFilterBranchTemp(null);
		setFilterCompTemp(null);
		setFilterComp(null);
		setBranches([]);
		setAttendances([]);
	}

	const onFilterCompanyChange = (val) => {
		setCurrentPage(1);
		setBranches(val.branches);
		setFilterBranchTemp(null);
		setFilterCompTemp(val);

		setFilterBranch(null);
		setAttendances([]);
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
	};

	const onViewAttendance = (e, attendance) => {
		e.preventDefault();
		setModalView(true);
		setSelectedRow(attendance);
	}


	return canAccess('attendance_view') ? (
		<>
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
							<div className="toggle-wrap nk-block-tools-toggle">
								<div className="toggle-expand-content">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, branches: company.branches }))}
														className="w-250px"
														placeholder="Select Company"
														value={filterCompTemp}
														onChange={(val) => onFilterCompanyChange(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isDisabled={branches.length == 0}
														options={branches?.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
														className="w-250px"
														placeholder="Select Branch"
														value={filterBranchTemp}
														onChange={(val) => setFilterBranchTemp(val)}
													/>
												</div>
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterCompTemp == null || filterBranchTemp == null}
															color="light"
															outline
															className="btn-dim"
															onClick={async () => await onFilterApply()}
														>
															Apply
														</Button>
														{(filterComp && filterBranch) && (
															<Button
																color="danger"
																outline
																className="btn-dim ms-1"
																onClick={() => onFilterReset()}
															>
																Reset
															</Button>
														)}
													</span>
												</div>
											</div>
										</li>
										{(filterComp && filterBranch) && (
											<li>
												<UncontrolledDropdown>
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
										)}
									</ul>
								</div>
							</div>
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>

				{(filterBranch && filterComp) && (
					<>
						<Block>
							<div className="card-stretch">
								<div className="card card-bordered border-bottom-0">
									<div className="card-inner card-tools-toggle" style={{ padding: '15px' }}>
										<div className="border p-1 mb-2 mx-1 row rounded">
											<div className="col-md-2">
												<div className="text-gray">Overview</div>
												<div className="fs-4">{moment(filterDate).format("DD MMMM YYYY")}</div>
											</div>
											<div className="col-md-1">
												<div className="text-gray">Employee</div>
												<div className="fs-4">{formatNumber(attendances?.totalData ?? 0)}</div>
											</div>
											<div className="col-md-1">
												<div className="text-gray">Present</div>
												<div className="fs-4">{formatNumber(attendances?.totalPresent ?? 0)}</div>
											</div>
											<div className="col-md-1">
												<div className="text-gray">On time</div>
												<div className="fs-4">{formatNumber(attendances?.totalOnTime ?? 0)}</div>
											</div>
											<div className="col-md-1">
												<div className="text-gray">Late</div>
												<div className="fs-4">{formatNumber(attendances?.totalLate ?? 0)}</div>
											</div>
											<div className="col-md-1">
												<div className="text-gray">Permit</div>
												<div className="fs-4">{formatNumber(attendances?.totalPermit ?? 0)}</div>
											</div>
											<div className="col-md-1">
												<div className="text-gray">Leave</div>
												<div className="fs-4">{formatNumber(attendances?.totalLeave ?? 0)}</div>
											</div>
											<div className="col-md-1 d-flex align-items-center">
												<Link>See Report <Icon name="arrow-right" /></Link>
											</div>
										</div>
										<div className="card-title-group mx-1">
											<div className="card-tools">
												<ul className="nk-block-tools g-3">
													<li>
														<DatePicker
															selected={filterDate}
															onChange={(date) => setFilterDate(date)}
															dateFormat="dd MMMM yyyy"
															className="form-control date-picker text-center fw-bold"
														/>
													</li>
													{attendances?.holiday && (
														<li>
															<Badge color="warning" >
																Holiday
															</Badge>
														</li>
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
																onChange={filterSearchChanges}
															/>
														</div>
													</li>
												</ul>
											</div>
										</div>
									</div>
								</div>
								<DataTable className="table-attendance mt-0">
									<DataTableBody compact>
										<DataTableHead>
											<DataTableRow size="sm">
												<div className="d-flex align-center">
													<div className="ms-1">
														<span className="text-black fw-bold no-wrap">Employee</span>
														<span className="sub-text">Position</span>
													</div>
												</div>
											</DataTableRow>
											<DataTableRow size="sm" className="text-center">
												<span className="text-black fw-bold no-wrap">NIP</span>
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
											<DataTableRow size="sm" className="text-center">
												<span className="text-black fw-bold no-wrap">Actions</span>
											</DataTableRow>
										</DataTableHead>
										{/*Head*/}
										{!isFetching && attendances?.docs?.map((item) => {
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
												<DataTableItem key={item.employee_id} className={classRow}>
													<DataTableRow className={classRow}>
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
													<DataTableRow size="sm">
														<span className="tb-lead text-center ">{item.employee_nip}</span>
													</DataTableRow>
													<DataTableRow size="sm">
														<span className="tb-lead nowrap text-center fw-medium ff-italic">{item.shift_name}</span>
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
													<DataTableRow size="sm text-center">
														{item.attendance_checkin_latitude != null && (
															<Link className="btn btn-outline-light btn-xs" onClick={(ev) => onViewAttendance(ev, item)}>View</Link>
														)}
													</DataTableRow>
												</DataTableItem>
											);
										})}

									</DataTableBody>
									<div className="card-inner py-2">
										<div className="text-center">
											{isFetching && <Spinner />}
											{attendances?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
										</div>
										<div className="d-flex justify-between">
											{!isLoading && attendances?.docs?.length > 0 && (
												<>
													<PaginationComponent
														itemPerPage={attendances.limit}
														totalItems={attendances.totalData}
														paginate={onPageChange}
														currentPage={currentPage}
													/>
													<div>
														<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (attendances?.totalData) ? formatNumber(attendances?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(attendances?.totalData ?? 0) : 0}</span>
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
								</DataTable>
							</div>
						</Block>
					</>
				)}

				<ModalView
					open={modalView}
					data={selectedRow}
					closeModal={() => {
						setModalView(false);
						setTimeout(() => {
							setSelectedRow({});
						}, 200)
					}}
				/>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};
export default AttendanceList;
