import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "@components/Component";

import { useEssListQuery, useEssResetLoginMutation } from "./essApi";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useCompanyMiscAdminQuery } from "../../../utils/miscHrmsApi";

import './style.css';
import Swal from "sweetalert2";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const EssList = () => {
	const title = 'ESS (Employee Self Service)';
	const { canAccess } = useAccess();

	const [currentPage, setCurrentPage] = useState(1);
	const [positions, setPositions] = useState([]);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [filterPosTemp, setFilterPosTemp] = useState([]);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterPos, setFilterPos] = useState([]);
	const [filterComp, setFilterComp] = useState([]);
	const [filterSearch, setFilterSearch] = useState("");
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	});

	const { data: companies } = useCompanyMiscAdminQuery();
	const [resetLoginEssApi] = useEssResetLoginMutation();
	const { data: employees, isLoading, isFetching, refetch } = useEssListQuery({
		page: currentPage,
		limit: itemPerPage,
		position: filterPos?.map((pos) => pos.value) ?? null,
		company: filterComp?.value,
		search: filterSearch
	});

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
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

	const onFilterDropdownApply = () => {
		setFilterPos(filterPosTemp);
		setFilterComp(filterCompTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterPos([]);
		setFilterPosTemp([]);
		setFilterComp([]);
		setFilterCompTemp([]);
		setPositions([]);
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const handleFilterCompanyChange = (val) => {
		setFilterCompTemp(val);
		setFilterPosTemp([]);
		setPositions(val.positions);
	}

	const handleReset = async (id) => {
		Swal.fire({
			title: `Reset Login Employee?`,
			text: "Are you sure want to reset login employee?",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, Reset`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					await resetLoginEssApi(id).unwrap();

					setAlert({
						open: true,
						message: 'Employee Login has been reset succesfully',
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
				}
			}
		});
	}

	return canAccess('ess_view') ? (
		<>
			<Head title={title}></Head>
			<Content>
				<BlockHead size="sm">ƒ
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
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id, positions: company.positions }))}
														className="w-250px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => handleFilterCompanyChange(val)}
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
															disabled={filterPosTemp.length == 0 && !filterCompTemp}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{(filterPos.length > 0 || filterComp?.value != undefined) && (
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
						<div className="card-inner overview-card position-relative card-tools-toggle">
							<div className="border p-1 mx-0 row rounded">
								<div className="col-md-2">
									<div className="text-gray">Overview of Period</div>
									<div className="fs-4">{moment().format("MMMM YYYY")}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Total Employee</div>
									<div className="fs-4">{formatNumber(employees?.totalEmployee ?? 0)}</div>
								</div>
								<div className="col-md-2">
									<div className="text-gray">Active ESS Login</div>
									<div className="fs-4">{formatNumber(employees?.totalLogin ?? 0)}</div>
								</div>
							</div>
						</div>
						<DataTableBody>
							<DataTableHead>
								<DataTableRow size="md">
									<span className="sub-text">Name</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">NIP</span>
								</DataTableRow>
								<DataTableRow size="sm">
									<span className="sub-text">Company / Branch</span>
								</DataTableRow>
								<DataTableRow size="sm">
									<span className="sub-text">Position</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Last Active</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Device Brand</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Device Name</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Device OS</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Device IP</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Log In?</span>
								</DataTableRow>
								{canAccess('ess_edit') && (
									<DataTableRow size="md">
										<span className="sub-text">Action</span>
									</DataTableRow>
								)}
							</DataTableHead>
							{!isFetching && employees.docs?.map((item) => {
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
													<span className="tb-lead no-wrap">{item.employee_name}</span>
													<span className="text-muted fw-normal">{item.employee_gender}</span>
												</div>
											</div>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">{item.employee_nip} </span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="tb-lead no-wrap">{item.company_name}</span>
											<span className="sub-text">{item.branch_name}</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span>{item.position_name}</span>
										</DataTableRow>
										<DataTableRow>
											<span className="no-wrap">{item.employee_last_active ? moment(item.employee_last_active, 'YYYY-MM-DD').format('DD MMM YYYY') : '-'}</span>
										</DataTableRow>
										<DataTableRow>
											<span className="no-wrap">{item.device_brand}</span>
										</DataTableRow>
										<DataTableRow>
											<span>{item.device_name}</span>
										</DataTableRow>
										<DataTableRow>
											<span className="no-wrap">{item.device_os}</span>
										</DataTableRow>
										<DataTableRow>
											<span>{item.device_ip}</span>
										</DataTableRow>
										<DataTableRow size="md">
											{item.device_is_login != null ? <Badge color="primary">Active</Badge> : <Badge color="secondary">Inactive</Badge>}
										</DataTableRow>
										{canAccess('ess_edit') && (
											<DataTableRow className="">
												{item.device_is_login != null && (
													<Button
														color="danger"
														size="xs"
														onClick={(e) => {
															e.preventDefault();
															handleReset(item.employee_id);
														}}
													>
														<span>Reset</span>
													</Button>
												)}
											</DataTableRow>
										)}
									</DataTableItem>
								);
							})}
						</DataTableBody>
						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{employees?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && employees?.docs?.length > 0 && (
									<>
										<PaginationComponent
											itemPerPage={employees.limit}
											totalItems={employees.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
										<div>
											<span>{currentPage > 1 ? formatNumber(((currentPage - 1) * itemPerPage)) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? formatNumber(employees?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0}</span>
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
		</>
	) : (
		<AccessDenied />
	);
};

export default EssList;