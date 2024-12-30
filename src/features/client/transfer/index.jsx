import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import download from "downloadjs";
import _, { debounce } from 'lodash';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import AddModal from "./AddModal";
import Head from "../../../layout/head/Head";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/utils";
import { useTransferCreateMutation, useTransferExportMutation, useTransferListQuery } from "./transferApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, UserAvatar } from "../../../components/Component";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const TransferList = () => {
	const title = 'Employee Transfer';
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [modal, setModal] = useState({ add: false });
	const [itemPerPage, setItemPerPage] = useState(20);
	const [filterSearch, setFilterSearch] = useState("");
	const [isLoadingData, setIsLoadingData] = useState(false);
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [formData, setFormData] = useState({
		type: null,
		employee: null,
		group: null,
		branch: null,
		position: null,
		document: null,
	});

	// API
	const [transferCreateApi] = useTransferCreateMutation();
	const [transferExportApi] = useTransferExportMutation();
	const { data: transfers, isLoading, isFetching, refetch } = useTransferListQuery({
		page: currentPage,
		limit: itemPerPage,
		search: filterSearch,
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
					filters: { search: filterSearch },
					type: 'excel'
				});

				download(data, 'transfer.xlsx');
			} else {
				const { data } = await transferExportApi({
					filters: { search: filterSearch },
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

	const onTransferSubmit = async (submitData) => {
		try {
			const { type, employee, group = null, branch = null, position, salary, file } = submitData;
			const formValues = new FormData();

			formValues.append('employeeId', employee.value);
			formValues.append('type', type.value);

			if (type.value == 'rotation') {
				formValues.append('group', group.value);
				formValues.append('branch', branch.value);
			}

			formValues.append('position', position.value);
			formValues.append('salary', salary);

			if (file) {
				formValues.append('file', file);
			}
			setIsLoadingData(true);
			const { data } = await transferCreateApi(formValues).unwrap();

			setAlert({
				open: true,
				message: 'Transfer Employee Has Been Created',
				type: 'success',
			})

			setTimeout(() => {
				onClickView(data)
			}, 1000);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			})
		} finally {
			setIsLoadingData(false);
			setModal({ ...modal, add: false });
			resetForm();
			await refetch();
		}
	}

	const resetForm = () => {
		setFormData({
			type: null,
			employee: null,
			group: null,
			branch: null,
			position: null,
			document: null,
		})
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
										{canAccess('transfer_add') && (
											<>
												<li className="btn-toolbar-sep"></li>
												<li className="nk-block-tools-opt">
													<Button color="primary" className="btn-text" onClick={() => setModal({ add: true })}>
														Add Transfer
													</Button>
												</li>
											</>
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
									<span className="sub-text">Group / Branch</span>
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
								<DataTableRow className="text-end">
									<span className="sub-text">Action</span>
								</DataTableRow>
							</DataTableHead>
							{!isFetching && transfers.docs?.map((item) => {
								return (
									<DataTableItem key={item.grading_id}>
										<DataTableRow>
											<Link onClick={(e) => {
												e.preventDefault();
												onClickView(item.grading_id);
											}}>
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
											<span className="tb-lead">{item.company_group_name}</span>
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
									</DataTableItem>
								);
							})}
						</DataTableBody>
						{transfers?.totalPage > 1 && (
							<div className="card-inner py-2">
								<div className="text-center">
									{isFetching && <Spinner />}
									{transfers?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
								</div>
								<div className="d-flex justify-between">
									{!isLoading && (
										<>
											<PaginationComponent
												itemPerPage={transfers.limit}
												totalItems={transfers.totalData}
												paginate={onPageChange}
												currentPage={currentPage}
											/>
											<div>
												<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (transfers?.totalData) ? (transfers?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(transfers?.totalData ?? 0) : 0}</span>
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

				<AddModal
					modal={modal.add}
					formData={formData}
					setFormData={setFormData}
					closeModal={() => setModal({ ...modal, add: false })}
					onSubmit={onTransferSubmit}
					isLoading={isLoadingData}
				/>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};
export default TransferList;
