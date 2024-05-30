import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
import SimpleBar from "simplebar-react";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { findUpper } from "@utils/Utils";
import { formatNumber } from "@utils/Utils";
import { Icon, PaginationComponent, UserAvatar } from "@components/Component";

import DetailView from "./view";
import { useEmployeeChangeListQuery } from "./employeeChangeApi";
import _ from 'lodash';

const InboxBody = () => {
	const [filterSearch, setFilterSearch] = useState('');
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(10);
	const [selectedRequestId, setSelectedRequestId] = useState(0);

	const { data: employees, isLoading, isFetching, refetch } = useEmployeeChangeListQuery({
		page: currentPage,
		limit: itemPerPage,
		search: filterSearch,
	});

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => setFilterSearch(e.target.value), 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSeachChanges.cancel();
		};
	});

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	return (
		<div className="nk-ibx-body bg-white">
			{selectedRequestId > 0 ? (
				<DetailView pop={async () => {
					setSelectedRequestId(0);
					await refetch();
				}} id={selectedRequestId} />
			) : (
				<>
					<div className="nk-ibx-head">
						<div className="nk-ibx-head-actions">
							<h5 className="mb-0">Request Change Information Employee</h5>
						</div>
						<div>
							<ul className="nk-ibx-head-tools g-1">
								<li>
									<div className="form-inline flex-nowrap gx-3">
										<div className="form-control-wrap">
											<div className="form-icon form-icon-right">
												<Icon name="search"></Icon>
											</div>
											<input
												type="text"
												className="form-control"
												id="default-04"
												placeholder="Search Name / NIP"
												onChange={filterSeachChanges}
											/>
										</div>
									</div>
								</li>
							</ul>
						</div>
					</div>
					<SimpleBar className="nk-ibx-list">
						{employees?.docs?.map((item) => (
							<div className={`nk-ibx-item ${item.request_processed == 0 ? "" : "is-unread"}`} key={item.request_id}>
								<a
									href="#item"
									onClick={(e) => {
										e.preventDefault();
										setSelectedRequestId(item.request_id);
									}}
									className="nk-ibx-link current"
								>
									<span></span>
								</a>
								<div className="nk-ibx-item-elem nk-ibx-item-user">
									{/* Request By */}
									<div className="user-card">
										<UserAvatar
											theme={item.avatarBg}
											className="sq"
											text={findUpper(item.employee_name)}
											image={item.employee_image}
										/>
										<div className="user-name">
											<span className="lead-text mb-1">{item.employee_name}</span>
											<span className="text-muted fw-normal mt-5">{item.employee_nip}</span>
										</div>
									</div>
								</div>
								<div className="nk-ibx-item-elem nk-ibx-item-fluid">
									<div className="nk-ibx-context-group">
										{/* Status Request */}
										<div className="nk-ibx-context-badges">
											{item.employee_temp_status == 0 && <Badge color="primary me-1">New Request</Badge>}
											{item.employee_temp_status == 1 && <Badge color="primary me-1">Published</Badge>}
											{item.employee_temp_status == 2 && <Badge color="info me-1">Checked</Badge>}
											{item.employee_temp_status == 3 && <Badge color="success me-1">Approved</Badge>}
										</div>
										{/* Judul request */}
										<div className="nk-ibx-context">
											<span className="nk-ibx-context-text">
												<span className="heading">
													{`Change Information ${_.capitalize(item.employee_temp_type)}`}
												</span>
											</span>
										</div>
									</div>
								</div>
								<div className="nk-ibx-item-elem nk-ibx-item-time">
									<div className="sub-text no-wrap ps-5">{item.employee_created != null ? moment(item.employee_created).format('ddd,DD MMMM Y hh:mm A') : moment().format('ddd,DD MMMM Y hh:mm A')}</div>
								</div>
								<div className="nk-ibx-item-elem nk-ibx-item-tools">
									<div className="ibx-actions">
										<ul className="ibx-actions-visible gx-2">
											<li>
												<UncontrolledDropdown>
													<DropdownToggle
														tag={"a"}
														href="#item"
														onClick={(ev) => ev.preventDefault()}
														className="dropdown-toggle btn btn-sm btn-icon btn-trigger"
													>
														<Icon name="more-h"></Icon>
													</DropdownToggle>
													<DropdownMenu end>
														<ul className="link-list-opt no-bdr">
															<li>
																<DropdownItem
																	tag="a"
																	href="#item"
																	onClick={(ev) => {
																		ev.preventDefault();
																		setSelectedRequestId(item.request_id)
																	}}
																>
																	<Icon name="eye"></Icon>
																	<span>View</span>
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
						))}
						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{employees?.docs?.length == 0 && <span className="text-silent">No requests found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isFetching && employees?.totalPage > 1 && (
									<>
										<PaginationComponent
											itemPerPage={employees.limit}
											totalItems={employees.totalData}
											paginate={onPageChange}
											currentPage={currentPage}
										/>
										<div>
											<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (employees?.totalData) ? (employees?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(employees?.totalData ?? 0) : 0}</span>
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
					</SimpleBar>
				</>
			)}
		</div>
	);
};

export default InboxBody;
