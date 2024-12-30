import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import download from "downloadjs";
import _, { debounce } from 'lodash';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/utils";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { useTransferExportMutation, useTransferListQuery } from "./transferApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "../../../components/Component";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const TransferList = () => {
	const title = 'Employee Transfer';
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterComp, setFilterComp] = useState([]);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [filterSearch, setFilterSearch] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [alert, setAlert] = useState({
		type: '',
		message: '',
		open: false,
	})

	// API
	const { data: companies } = useCompanyMiscListQuery();
	const [transferExportApi] = useTransferExportMutation();
	const { data: overtimes, isLoading, isFetching, refetch } = useTransferListQuery({
		page: currentPage,
		limit: itemPerPage,
		search: filterSearch,
		company: filterComp?.map((comp) => comp.value) ?? null,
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

	const filterSearchChanges = useMemo(() => {
		return debounce((e) => {
			setFilterSearch(e.target.value);
			setCurrentPage(1);
		}, 300);
	}, []);

	useEffect(() => {
		return () => {
			filterSearchChanges.cancel();
		};
	});

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			if (type == 'excel') {
				const { data } = await transferExportApi({
					filters: {
						search: filterSearch,
						company: filterComp?.map((comp) => comp.value) ?? null,
					},
					type: 'excel'
				});

				download(data, 'transfer.xlsx');
			} else {
				const { data } = await transferExportApi({
					filters: {
						search: filterSearch,
						company: filterComp?.map((comp) => comp.value) ?? null,
					},
					type: 'csv'
				});
				download(data, 'transfer.csv');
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

	const onFilterCompApply = () => {
		setCurrentPage(1);
		setFilterComp(filterCompTemp);
	}

	const onFilterCompReset = () => {
		setFilterComp([]);
		setFilterCompTemp([]);
		setCurrentPage(1);
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const onClickView = (gradingId) => {
		navigate('/hr/transfer/view', { state: { id: gradingId } })
	}

	return canAccess('transfer_view') ? (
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
								<Button
									className={`btn-icon btn-trigger toggle-expand me-n1 ${sm ? "active" : ""}`}
									onClick={() => updateSm(!sm)}
								>
									<Icon name="menu-alt-r"></Icon>
								</Button>
								<div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														isMulti
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
														className="w-250px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => setFilterCompTemp(val)}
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
														placeholder="Search Name or NIP"
														onChange={filterSearchChanges}
													/>
												</div>
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterCompTemp.length == 0}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterCompApply()}
														>
															Apply
														</Button>
														{filterComp.length > 0 && <Button
															color="danger"
															outline
															className="btn ms-1"
															onClick={() => onFilterCompReset()}
														>
															Reset
														</Button>}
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
						</BlockHeadContent>
					</BlockBetween>
					{alert.open && <UncontrolledAlert className="alert-icon mt-3" alert-dismis color={alert.type} fade={true}>
						<Icon name="check-circle" />
						{alert.message}
					</UncontrolledAlert>}
				</BlockHead>

				<Block>
					<DataTable className="card-stretch">
						<DataTableBody compact>
							<DataTableHead>
								<DataTableRow size="md">
									<span className="sub-text">Name</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">NIP</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Company / Branch</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Type</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Created At</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Status</span>
								</DataTableRow>
								{canAccess('transfer_detail') && (
									<DataTableRow className="text-end">
										<span className="sub-text">Action</span>
									</DataTableRow>
								)}
							</DataTableHead>
							{!isFetching && overtimes.docs?.map((item) => {
								return (
									<DataTableItem key={item.grading_id}>
										<DataTableRow>
											<Link
												className={!canAccess('transfer_detail') && 'unclickable'}
												onClick={(e) => {
													e.preventDefault();
													canAccess('transfer_detail') && onClickView(item.grading_id);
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
														<span className="text-muted fw-normal">{item.position_name}</span>
													</div>
												</div>
											</Link>
										</DataTableRow>
										<DataTableRow size="md">
											<span>{item.employee_nip}</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="tb-lead">{item.company_name}</span>
											<span className="sub-text">{item.branch_name}</span>
										</DataTableRow>
										<DataTableRow size="md">
											<span className="tb-lead">{_.capitalize(item.grading_type)}</span>
										</DataTableRow>
										<DataTableRow size="md">
											<span>{moment(item.grading_created).format('dddd, DD MMMM Y h:m A')}</span>
										</DataTableRow>
										<DataTableRow size="lg">
											{item.grading_approved == 0 && <Badge color="primary">On Progress</Badge>}
											{item.grading_approved == 1 && <Badge color="success">Approved</Badge>}
										</DataTableRow>
										{canAccess('transfer_detail') && (
											<DataTableRow className="nk-tb-col-tools">
												<ul className="nk-tb-actions gx-1">
													<li>
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	<li>
																		<DropdownItem
																			tag="a"
																			href="#suspend"
																			onClick={(ev) => {
																				ev.preventDefault();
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
											</DataTableRow>
										)}
									</DataTableItem>
								);
							})}
						</DataTableBody>
						{overtimes?.totalPage > 1 && (
							<div className="card-inner py-2">
								<div className="text-center">
									{isFetching && <Spinner />}
									{overtimes?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
								</div>
								<div className="d-flex justify-between">
									{!isLoading && (
										<>
											<PaginationComponent
												itemPerPage={overtimes.limit}
												totalItems={overtimes.totalData}
												paginate={onPageChange}
												currentPage={currentPage}
											/>
											<div>
												<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (overtimes?.totalData) ? (overtimes?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(overtimes?.totalData ?? 0) : 0}</span>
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
						)}
					</DataTable>
				</Block>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};
export default TransferList;
