import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import { debounce } from 'lodash';
import SimpleBar from "simplebar-react";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledDropdown } from "reactstrap";

import { findUpper } from "@utils/utils";
import { Button, Icon, RSelect, UserAvatar, PaginationComponent } from "@components/Component";

import DetailView from "./view";
import { useRequestListQuery } from "../requestApi";
import { formatNumber } from "@utils/utils";

const InboxBody = () => {
	const [filterSearch, setFilterSearch] = useState('');
	const [filterStatusTemp, setFilterStatusTemp] = useState([]);
	const [filterStatus, setFilterStatus] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(10);
	const [selectedRequestId, setSelectedRequestId] = useState(0);

	const { data: requests, isLoading, isFetching, refetch } = useRequestListQuery({
		type: 'reactivate',
		page: currentPage,
		limit: itemPerPage,
		search: filterSearch,
		status: filterStatus?.map((item) => item.value),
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

	const onFilterDropdownApply = () => {
		setFilterStatus(filterStatusTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterStatus([]);
		setFilterStatusTemp([]);
	}

	return (
		<div className="nk-ibx-body bg-white">
			{selectedRequestId > 0 ? (
				<DetailView pop={async () => {
					setSelectedRequestId(0);
					await refetch();
				}} id={selectedRequestId} />
			) : (
				<React.Fragment>
					<div className="nk-ibx-head">
						<div className="nk-ibx-head-actions">
							<h5 className="mb-0">Request Reactivate Employee</h5>
						</div>
						<div>
							<ul className="nk-ibx-head-tools g-1">
								<li>
									<div className="form-inline flex-nowrap gx-3">
										<div className="form-wrap">
											<RSelect
												isMulti
												options={[
													{ value: 0, label: 'Unprocessed' },
													{ value: 1, label: 'Processed' },
												]}
												className="w-200px"
												placeholder="All Status"
												value={filterStatusTemp}
												onChange={(val) => setFilterStatusTemp(val)}
											/>
										</div>
										<div className="form-control-wrap">
											<div className="form-icon form-icon-right">
												<Icon name="search"></Icon>
											</div>
											<input
												type="text"
												className="form-control"
												id="default-04"
												placeholder="Search Title"
												onChange={filterSeachChanges}
											/>
										</div>
										<div className="btn-wrap">
											<span className="d-none d-md-block">
												<Button
													disabled={filterStatusTemp.length == 0}
													color="light"
													outline
													className="btn-dim"
													onClick={() => onFilterDropdownApply()}
												>
													Apply
												</Button>
												{(filterStatus.length > 0) && <Button
													color="danger"
													outline
													className="btn ms-1"
													onClick={() => onFilterDropdownReset()}
												>
													Reset
												</Button>}
											</span>
										</div>
									</div>
								</li>
							</ul>
						</div>
					</div>
					<React.Fragment>
						<SimpleBar className="nk-ibx-list">
							<>
								{requests?.docs?.map((item) => (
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
												<UserAvatar className="sq" text={findUpper(item.user_name)} theme="primary" />
												<div className="user-name">
													<div className="lead-text">{item.user_name}</div>
												</div>
											</div>
										</div>
										<div className="nk-ibx-item-elem nk-ibx-item-fluid">
											<div className="nk-ibx-context-group">
												{/* Status Request */}
												<div className="nk-ibx-context-badges">
													{item.request_status == 0 && <Badge color="primary me-1">New Request</Badge>}
													{item.request_status == 1 && <Badge color="primary me-1">Published</Badge>}
													{item.request_status == 2 && <Badge color="info me-1">Checked</Badge>}
													{item.request_status == 3 && <Badge color="success me-1">Approved</Badge>}
													{item.request_processed == 1 ? (
														<Badge color="primary">
															Processed
														</Badge>
													) : (
														<Badge color="danger">
															Unprocessed
														</Badge>
													)}
												</div>
												{/* Judul request */}
												<div className="nk-ibx-context">
													<span className="nk-ibx-context-text">
														<span className="heading">
															{item.request_title}
														</span>
													</span>
												</div>
											</div>
										</div>
										<div className="nk-ibx-item-elem nk-ibx-item-attach me-5">
											{item.request_file ? (
												<a href={`https://is3.cloudhost.id/hrmsfiles/request/${item.request_file}`} target="_blank" download>
													<Badge color="light">Download</Badge>
												</a>
											) : (
												<Badge color="light">File not Exist</Badge>
											)}
										</div>
										<div className="nk-ibx-item-elem nk-ibx-item-time">
											<div className="sub-text no-wrap">
												<span>{moment(item.request_created_at).utcOffset(7, true).format('DD MMMM Y hh:mm A')}</span>
											</div>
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
										{requests?.docs?.length == 0 && <span className="text-silent">No requests found</span>}
									</div>
									<div className="d-flex justify-between">
										{!isLoading && requests?.docs?.totalPage > 1 && (
											<>
												<PaginationComponent
													itemPerPage={requests.limit}
													totalItems={requests.totalData}
													paginate={onPageChange}
													currentPage={currentPage}
												/>
												<div>
													<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (requests?.totalData) ? (requests?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(requests?.totalData ?? 0) : 0}</span>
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
						</SimpleBar>
					</React.Fragment>
				</React.Fragment>
			)}
		</div>
	);
};

export default InboxBody;
