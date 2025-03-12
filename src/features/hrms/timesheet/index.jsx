import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import download from 'downloadjs';
import { debounce } from 'lodash';
import { Link } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import ViewModal from "./ViewModal";
import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/utils";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useGetTimesheetQuery, useTimesheetExportMutation } from "./timesheetApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

import './style.css';

const TimesheetList = () => {
	const title = 'Timesheet';
	const { canAccess } = useAccess();

	const [branches, setBranches] = useState([]);
	const [positions, setPositions] = useState([]);
	const [filterStatusTemp, setFilterStatusTemp] = useState([]);
	const [filterStatus, setFilterStatus] = useState([]);
	const [filterCompTemp, setFilterCompTemp] = useState(null);
	const [filterBranchTemp, setFilterBranchTemp] = useState([]);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterComp, setFilterComp] = useState({});
	const [filterBranch, setFilterBranch] = useState([]);
	const [filterPos, setFilterPos] = useState([]);
	const [filterSearch, setFilterSearch] = useState("");
	const [viewTimesheet, setViewTimesheet] = useState(null);
	const [alert, setAlert] = useState({ type: '', message: '', open: false });

	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);

	const { data: companies } = useCompanyMiscListQuery();
	const [timesheetExport, { isLoading: isLoadingExport }] = useTimesheetExportMutation();
	const { data: timesheets, isFetching, refetch, isLoading } = useGetTimesheetQuery({
		page: 1,
		limit: 10,
		company: filterComp?.value ?? null,
		branch: filterBranch?.value ?? null,
		position: filterPos?.map((pos) => pos.value) ?? null,
		search: filterSearch,
		status: filterStatus?.map((status) => status.value) ?? null
	});

	const filterSearchChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSearchChanges.cancel();
		};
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

	const handleExport = async (format) => {
		// setIsLoadingExport(true);
		try {
			let fileName;

			const { data } = await timesheetExport({
				company: filterComp?.value ?? null,
				branch: filterBranch?.value ?? null,
				position: filterPos?.map((pos) => pos.value) ?? null,
				search: filterSearch,
				status: filterStatus?.map((status) => status.value) ?? null,
				format: format
			});

			if (format == 'excel') {
				fileName = 'timesheet.xlsx';
			} else {
				fileName = 'timesheet.csv';
			}

			download(data, fileName);
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			});
		} finally {
			// setIsLoadingExport(false);
		}
	};

	const onFilterCompanyChange = (val) => {
		setFilterCompTemp(val);
		setBranches(val.branches);
		setFilterBranchTemp(null);
		setPositions(val.positions);
		setFilterPos([]);
	}

	const onFilterDropdownApply = () => {
		setFilterComp(filterCompTemp);
		setFilterBranch(filterBranchTemp);
		setFilterPos(filterPosTemp);
		setFilterStatus(filterStatusTemp);
	}

	const onFilterDropdownReset = () => {
		setPositions([]);
		setFilterPos([]);
		setFilterPosTemp([]);
		setBranches([]);
		setFilterBranch([]);
		setFilterBranchTemp([]);
		setFilterComp(null);
		setFilterCompTemp(null);
		setFilterStatus([]);
		setFilterStatusTemp([]);
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	return true ? (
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

						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>

				<Block>
					<DataTable className="card-stretch">
						<div className="card-inner top-card card-tools-toggle" style={{ padding: '15px' }}>
							<div className="card-title-group mx-1">
								<div className="form-wrap me-2">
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
								</div>
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														isMulti
														options={[
															{ label: 'In Progress', value: 'in_progress' },
															{ label: 'Done', value: 'done' },
														]}
														className="w-200px"
														placeholder="All Task Status"
														value={filterStatusTemp}
														onChange={(val) => setFilterStatusTemp(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, positions: company.positions, branches: company.branches }))}
														className="w-200px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => onFilterCompanyChange(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isDisabled={branches.length == 0}
														options={branches?.map((branch) => ({ label: branch.branch_name, value: branch.branch_id }))}
														className="w-200px"
														placeholder="Select Branch"
														value={filterBranchTemp}
														onChange={(val) => setFilterBranchTemp(val)}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isMulti
														isDisabled={positions.length == 0}
														options={positions?.map((position) => ({ label: position.position_name, value: position.position_id }))}
														className="w-200px"
														placeholder="Filter Position"
														value={filterPosTemp}
														onChange={(val) => setFilterPosTemp(val)}
													/>
												</div>
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterPosTemp.length == 0 && !filterCompTemp && filterStatusTemp.length == 0}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{(filterPos.length > 0 || filterComp?.value != undefined || filterStatus.length > 0) && (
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
									</ul>
								</div>
							</div>
						</div>

						<div className="card-inner overview-card position-relative card-tools-toggle">
							<div className="border p-1 mx-0 row rounded">
								<div className="col-md-2">
									<div className="text-gray">Overview of Period</div>
									<div className="fs-4">{moment().format("MMMM YYYY")}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Total Task</div>
									<div className="fs-4">{formatNumber(parseInt(timesheets?.statuses?.in_progress ?? 0) + parseInt(timesheets?.statuses?.done ?? 0))}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">In Progress</div>
									<div className="fs-4">{formatNumber(parseInt(timesheets?.statuses?.in_progress ?? 0))}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Done</div>
									<div className="fs-4">{formatNumber(parseInt(timesheets?.statuses?.done ?? 0))}</div>
								</div>
								{/* <div className="col-md-2 d-flex align-items-center">
									<Link
										onClick={(e) => {
											e.preventDefault();
											navigate('/report/employee')
										}}
									>
										See Report <Icon name="arrow-right" />
									</Link>
								</div> */}
							</div>
						</div>

						<DataTableBody compact>
							<DataTableHead>
								<DataTableRow size="md">
									<span className="sub-text">Employee</span>
								</DataTableRow>
								<DataTableRow size="sm">
									<span className="sub-text">Task</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Start At</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">End At</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Total Duration</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Status</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text"></span>
								</DataTableRow>
							</DataTableHead>

							{/*Head*/}
							{!isFetching && timesheets?.docs?.map((item) => {
								return (
									<DataTableItem key={item.timesheet_id} >
										<DataTableRow size="sm">
											<Link
												className={!true && 'unclickable'}
												onClick={(e) => {
													e.preventDefault();
													true && handleView(item.timesheet_id)
												}}
											>
												<div className="user-card">
													<UserAvatar
														theme={item.avatarBg}
														className="sq"
														text={findUpper(item.employee_name)}
														image={item.employee_image}
													/>
													<div className="user-name">
														<span className="tb-lead">{item.employee_name}</span>
														<span className=" text-muted fw-normal">{item.employee_nip}</span>
													</div>
												</div>
											</Link>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">{item.timesheet_title}</span>
										</DataTableRow>
										<DataTableRow>
											<span>{moment(item.start_at).format("DD MMMM YYYY HH:mm")}</span>
										</DataTableRow>
										<DataTableRow>
											<span>{moment(item.end_at).format("DD MMMM YYYY HH:mm")}</span>
										</DataTableRow>
										<DataTableRow>
											<span>{formatNumber(item.timesheet_duration)} minutes</span>
										</DataTableRow>
										<DataTableRow size="md">
											<span>
												{item.timesheet_status == 'IN PROGRESS' && <Badge color="primary">In Progress</Badge>}
												{item.timesheet_status == 'DONE' && <Badge color="success">Done</Badge>}
											</span>
										</DataTableRow>
										<DataTableRow className="nk-tb-col-tools">
											{true && (
												<ul className="nk-tb-actions gx-1">
													<li>
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li onClick={() => { }}>
																		<DropdownItem
																			tag="a"
																			href="#suspend"
																			onClick={(ev) => {
																				ev.preventDefault();
																				setViewTimesheet(item);
																			}}
																		>
																			<Icon name="eye"></Icon>
																			<span>Detail</span>
																		</DropdownItem>
																	</li>
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													</li>
												</ul>
											)}
										</DataTableRow>
									</DataTableItem>
								);
							})}
						</DataTableBody>

						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{timesheets?.docs?.length == 0 && <span className="text-silent">No timesheet found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && timesheets?.docs?.length > 0 && (
									<>
										<PaginationComponent
											itemPerPage={timesheets.limit}
											totalItems={timesheets.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
										<div>
											<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (timesheets?.totalData) ? formatNumber(timesheets?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(timesheets?.totalData ?? 0) : 0}</span>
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
				</Block>
			</Content>

			<ViewModal modal={viewTimesheet != null} closeModal={() => setViewTimesheet(null)} data={viewTimesheet} />
		</React.Fragment>
	) : <AccessDenied />;
};

export default TimesheetList;