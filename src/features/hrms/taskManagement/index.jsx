import React, { useEffect, useMemo, useState } from "react";
import moment from "moment";
import download from 'downloadjs';
import { debounce } from 'lodash';
import { Link, useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { FaListCheck } from "react-icons/fa6";
import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import { useTaskExportMutation, useTaskListQuery } from "./taskApi";
import TaskStatusBadge from "./components/TaskStatusBadge";
import TaskPriorityBadge from "./components/TaskPriorityBadge";
import { findUpper, formatNumber } from "../../../utils/utils";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";

import './style.css';

const TaskManagement = () => {
	const title = 'Task Management';
	const navigate = useNavigate();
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
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);

	const [taskExport, { isLoading: isLoadingExport }] = useTaskExportMutation();
	const { data: companies } = useCompanyMiscListQuery({ code: 'task_management_view' });
	const { data: tasks, isFetching, refetch, isLoading } = useTaskListQuery({
		page: currentPage,
		limit: itemPerPage,
		company: filterComp?.value ?? null,
		branch: filterBranch?.value ?? null,
		status: filterStatus?.map(status => status.value) ?? null,
		position: filterPos?.map(pos => pos.value) ?? null,
		search: filterSearch
	});

	const filterSearchChanges = useMemo(() => debounce(e => setFilterSearch(e.target.value), 300), []);

	useEffect(() => {
		return () => filterSearchChanges.cancel();
	}, [filterSearchChanges]);

	useEffect(() => {
		if (alert.open) {
			const timer = setTimeout(() => setAlert({ type: '', message: '', open: false }), 5000);
			return () => clearTimeout(timer);
		}
	}, [alert]);

	const handleExport = async (format) => {
		try {
			let fileName;

			const { data } = await taskExport({
				company: filterComp?.value ?? null,
				branch: filterBranch?.value ?? null,
				position: filterPos?.map((pos) => pos.value) ?? null,
				search: filterSearch,
				status: filterStatus?.map((status) => status.value) ?? null,
				format: format
			});

			if (format == 'excel') {
				fileName = 'Task Management.xlsx';
			} else {
				fileName = 'Task Management.csv';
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
	};

	const onFilterDropdownApply = () => {
		setFilterComp(filterCompTemp);
		setFilterBranch(filterBranchTemp);
		setFilterPos(filterPosTemp);
		setFilterStatus(filterStatusTemp);
	};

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

	};

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	};

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	return canAccess('task_management_view') ? (
		<React.Fragment>
			<Head title={title} />
			<Content>
				<BlockHead size="sm">
					<BlockBetween>
						<BlockHeadContent>
							<BlockTitle tag="h3" page>{title}</BlockTitle>
						</BlockHeadContent>
						<BlockHeadContent>
							{canAccess('task_management_add') && (
								<div className="toggle-wrap nk-block-tools-toggle">
									<Button color="primary" onClick={() => navigate('/extensions/task-management/add')}>
										<span>Add Task</span>
									</Button>
								</div>
							)}
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && (
						<UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade>
							<Icon name="check-circle" />
							{alert.message}
						</UncontrolledAlert>
					)}
				</BlockHead>

				<Block>
					<DataTable className="card-stretch">
						<div className="card-inner top-card card-tools-toggle" style={{ padding: '15px' }}>
							<div className="card-title-group mx-1">
								<div className="form-wrap me-2">
									<div className="form-control-wrap">
										<div className="form-icon form-icon-right">
											<Icon name="search" />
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
															{ label: 'Todo', value: 'Todo' },
															{ label: 'In Progress', value: 'In Progress' },
															{ label: 'Done', value: 'Done' },
														]}
														className="w-200px"
														placeholder="All Task Status"
														value={filterStatusTemp}
														onChange={setFilterStatusTemp}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														options={companies?.map(company => ({
															label: company.company_name,
															value: company.company_id,
															positions: company.positions,
															branches: company.branches
														}))}
														className="w-200px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={onFilterCompanyChange}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isDisabled={branches.length === 0}
														options={branches?.map(branch => ({
															label: branch.branch_name,
															value: branch.branch_id
														}))}
														className="w-200px"
														placeholder="Select Branch"
														value={filterBranchTemp}
														onChange={setFilterBranchTemp}
													/>
												</div>
												<div className="form-wrap">
													<RSelect
														isMulti
														isDisabled={positions.length === 0}
														options={positions?.map(position => ({
															label: position.position_name,
															value: position.position_id
														}))}
														className="w-200px"
														placeholder="Filter Position"
														value={filterPosTemp}
														onChange={setFilterPosTemp}
													/>
												</div>
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterPosTemp.length === 0 && !filterCompTemp && filterStatusTemp.length === 0}
															color="light"
															outline
															className="btn-dim"
															onClick={onFilterDropdownApply}
														>
															Apply
														</Button>
														{(filterPos.length > 0 || filterComp?.value !== undefined || filterStatus.length > 0) && (
															<Button
																color="danger"
																outline
																className="btn ms-1"
																onClick={onFilterDropdownReset}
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
									<div className="fs-4">{moment().format('MMMM YYYY')}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Total Task</div>
									<div className="fs-4">{tasks?.statuses?.total ?? 0}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Todo</div>
									<div className="fs-4">{tasks?.statuses?.todo ?? 0}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">In Progress</div>
									<div className="fs-4">{tasks?.statuses?.in_progress ?? 0}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Done</div>
									<div className="fs-4">{tasks?.statuses?.done ?? 0}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Complete</div>
									<div className="fs-4">{tasks?.statuses?.complete ?? 0}</div>
								</div>
							</div>
						</div>

						<DataTableBody compact>
							<DataTableHead>
								{['Task', 'Created By', 'Due Date', 'Assignee', 'Priority', 'Progress', '', 'Status'].map((header, index) => (
									<DataTableRow size={header === 'Assignee' ? 'sm' : 'md'} key={index}>
										<span className="sub-text">{header}</span>
									</DataTableRow>
								))}
							</DataTableHead>
							{!isFetching && tasks.docs?.map(item => (
								<DataTableItem key={item.task_id}>
									<DataTableRow>
										<Link
											className={!canAccess('task_management_detail') && 'unclickable'}
											onClick={(e) => {
												e.preventDefault();
												canAccess('task_management_detail') && navigate(`/extensions/task-management/${item.task_id_hash}`);
											}}
										>
											<span className="tb-lead">
												{item.task_title}
												{item.subtask_count > 0 && (
													<span className="subtask-count ms-1 text-primary">
														<FaListCheck className="me-1" /> {item.subtask_count}
													</span>
												)}
											</span>
										</Link>
									</DataTableRow>
									<DataTableRow>
										{item.task_creator_name ? (
											<div className="user-card">
												<UserAvatar
													text={findUpper(item.task_creator_name)}
													image={item.task_creator_image}
												/>
												<div className="user-name">
													<span className="tb-lead">{item.task_creator_name}</span>
													<span className="text-muted fw-normal">{item.task_creator_type}</span>
												</div>
											</div>
										) : '-'}
									</DataTableRow>
									<DataTableRow>
										<span>{moment(item.task_due_date, 'YYYY-MM-DD').format('DD MMM YYYY')}</span>
									</DataTableRow>
									<DataTableRow className="nk-tb-orders-type">
										<ul className="icon-overlap">
											{item.employees.map((employee) => (
												<li
													data-bs-toggle="tooltip" data-bs-placement="top" title={`(${employee.employee_nip}) ${employee.employee_name}`}
												>
													<UserAvatar
														theme={employee.avatarBg}
														text={findUpper(employee.employee_name)}
														image={employee.employee_image}
													/>
												</li>
											))}
										</ul>
									</DataTableRow>
									<DataTableRow>
										<TaskPriorityBadge priority={item.task_priority} />
									</DataTableRow>
									<DataTableRow size="md">
										<Progress className="progress-bar progress-md rounded-pill bg-light" color="info" value={item.task_progress} />
									</DataTableRow>
									<DataTableRow size="md">
										<span className="sub-text">{item.task_progress}%</span>
									</DataTableRow>
									<DataTableRow size="md">
										<TaskStatusBadge status={item.task_status} />
									</DataTableRow>

								</DataTableItem>
							))}
						</DataTableBody>

						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{tasks?.docs?.length === 0 && <span className="text-silent">No task found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && tasks?.docs?.length > 0 && (
									<>
										<PaginationComponent
											itemPerPage={tasks.limit}
											totalItems={tasks.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
										<div>
											<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (tasks?.totalData) ? formatNumber(tasks?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(tasks?.totalData ?? 0) : 0}</span>
											<UncontrolledDropdown>
												<DropdownToggle tag="a" className="btn btn-trigger btn-icon dropdown-toggle">
													<Icon name="chevron-down" />
												</DropdownToggle>
												<DropdownMenu end className="dropdown-menu-xs">
													<ul className="link-check">
														<li><span>Show</span></li>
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
		</React.Fragment>
	) : <AccessDenied />;
};

export default TaskManagement;