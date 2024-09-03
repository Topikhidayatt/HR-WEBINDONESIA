import React, { useEffect, useMemo, useState } from "react";

import moment from 'moment';
import Swal from "sweetalert2";
import download from 'downloadjs';
import { debounce } from 'lodash';
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Badge, DropdownItem, DropdownMenu, DropdownToggle, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "@components/Component";

import ApprovalModal from "./approvalModal";
import Head from "../../../layout/head/Head";
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";
import Content from "../../../layout/content/Content";
import { findUpper, formatNumber } from "../../../utils/Utils";
import { useCompanyMiscListQuery } from "../../../utils/miscHrmsApi";
import { memoizedUserSelector } from "../../../store/reducers/authSlice";
import { useLoanApproveMutation, useLoanCheckedMutation, useLoanExportCsvMutation, useLoanExportExcelMutation, useLoanListQuery, useLoanRejectMutation } from "./loanApi";

const LoanList = () => {
	const title = 'Loan';
	const user = useSelector(memoizedUserSelector);
	const { canAccess } = useAccess();
	const [searchParams, setSearchParams] = useSearchParams();

	const [sm, updateSm] = useState(false);
	const [filterSearch, setFilterSearch] = useState("");
	const [isLoadingExport, setIsLoadingExport] = useState(false);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterComp, setFilterPos] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [selectedRow, setSelectedRow] = useState({});
	const [approvalType, setApprovalType] = useState('checked')
	const [alert, setAlert] = useState({ type: '', message: '', open: false });
	const [modal, setModal] = useState({ approval: false });
	const [isLoadingData, setIsLoadingData] = useState(false);

	const { data: companies } = useCompanyMiscListQuery();
	const [exportExcelApi] = useLoanExportExcelMutation();
	const [exportCsvApi] = useLoanExportCsvMutation();
	const [checkedApi] = useLoanCheckedMutation();
	const [approveApi] = useLoanApproveMutation();
	const [rejectApi] = useLoanRejectMutation();
	const { data: loans, isLoading, isFetching, refetch } = useLoanListQuery({
		reference: searchParams.get('reference') ?? null,
		type: 'loan',
		page: currentPage,
		limit: itemPerPage,
		company: filterComp?.map((comp) => comp.value) ?? null,
		search: filterSearch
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

	useEffect(() => {
		if (loans && searchParams.get('reference')) {
			handleApprovalClick(loans.docs[0], loans.docs[0].loan_reimburse_status == 0 ? 'checked' : 'approved');
		}
	}, [loans]);

	const handleApprovalClick = (row, type) => {
		setSelectedRow(row);
		setApprovalType(type);
		setModal({ approval: true });
	}

	const handleExport = async (type) => {
		setIsLoadingExport(true);
		try {
			if (type == 'excel') {
				const { data } = await exportExcelApi({
					type: 'loan',
					company: filterComp?.map((comp) => comp.value) ?? null,
					search: filterSearch
				});
				download(data, 'loan.xlsx');
			} else {
				const { data } = await exportCsvApi({
					company: filterComp?.map((comp) => comp.value) ?? null,
					search: filterSearch
				});
				download(data, 'loan.csv');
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
		setFilterPos(filterCompTemp);
	}

	const onFilterCompReset = () => {
		setFilterPos([]);
		setFilterCompTemp([]);
	}

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const onApprovalSubmit = async (formData) => {
		Swal.fire({
			title: `${approvalType} this request?`,
			text: "You won't be able to revert this action",
			icon: "warning",
			showCancelButton: true,
			confirmButtonText: `Yes, ${approvalType}`,
		}).then(async (result) => {
			if (result.isConfirmed) {
				try {
					setIsLoadingData(true);
					let response;

					let note = formData.note;

					if (note == '') {
						note = null;
					}

					if (approvalType == 'checked') {
						response = await checkedApi({ id: selectedRow.loan_reimburse_id, body: { note, installment: formData.installment } }).unwrap();
					} else if (approvalType == 'approve') {
						response = await approveApi({ id: selectedRow.loan_reimburse_id, note }).unwrap();
					} else {
						response = await rejectApi({ id: selectedRow.loan_reimburse_id, note }).unwrap();
					}

					if (response.status) {
						setModal({ checked: false });
						setSelectedRow('');
						setAlert({
							open: true,
							message: `Loan Request has been ${approvalType}`,
							type: 'success',
						})
						await refetch();
					} else {
						setAlert({
							open: true,
							message: response.message,
							type: 'warning',
						})
					}
				} catch (error) {
					setAlert({
						open: true,
						message: error?.data?.message || error.message,
						type: 'danger',
					})
				} finally {
					setSearchParams({});
					setIsLoadingData(false);
				}
			}
		});
	}

	return canAccess('loan_view') ? (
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
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={!filterCompTemp}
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
									<span className="sub-text">Company/Branch</span>
								</DataTableRow>
								<DataTableRow>
									<span className="sub-text">Date</span>
								</DataTableRow>
								<DataTableRow size="sm">
									<span className="sub-text">Total</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Document</span>
								</DataTableRow>
								<DataTableRow size="md">
									<span className="sub-text">Status</span>
								</DataTableRow>
								<DataTableRow className="text-end">
									<span className="sub-text"></span>
								</DataTableRow>
							</DataTableHead>
							{/*Head*/}
							{!isFetching && loans?.docs?.map((item) => {
								return (
									<DataTableItem key={item.loan_reimburse_id}>
										<DataTableRow>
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
										</DataTableRow>
										<DataTableRow size="md">
											<span>{item.employee_nip}</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="tb-lead">{item.company_name}</span>
											<span className="sub-text">{item.branch_name}</span>
										</DataTableRow>
										<DataTableRow size="md">
											<span>{moment(item.loan_reimburse_created_at).format('DD MMMM YYYY')}</span>
										</DataTableRow>
										<DataTableRow size="md">
											<span>Rp. {formatNumber(item.loan_reimburse_total)}</span>
										</DataTableRow>
										<DataTableRow size="lg">
											{item.loan_reimburse_file ? <a href={`https://is3.cloudhost.id/hrmsfiles/loan/${item.loan_reimburse_file}`} target="_blank" download>
												<Badge color="light">Download</Badge>
											</a> : <Badge color="light">File not Exist</Badge>}
										</DataTableRow>
										<DataTableRow size="lg">
											<span>
												{item.loan_reimburse_status == 0 && <Badge color="primary">New Request</Badge>}
												{item.loan_reimburse_status == 1 && <Badge color="info">Checked</Badge>}
												{item.loan_reimburse_status == 2 && <Badge color="success">Approved</Badge>}
												{![0, 1, 2].includes(item.loan_reimburse_status) && <Badge color="danger">Rejected</Badge>}
											</span>
										</DataTableRow>
										<DataTableRow className="nk-tb-col-tools text-end">
											<ul className="nk-tb-actions gx-1">
												<li>
													{((user.user_role == 'supervisor' && item.loan_reimburse_status == 0) || (user.user_role == 'manager' && item.loan_reimburse_status == 1)) && canAccess(['loan_approve', 'loan_publish']) && (
														<UncontrolledDropdown>
															<DropdownToggle tag="a" className="dropdown-toggle btn btn-icon btn-trigger">
																<Icon name="more-h"></Icon>
															</DropdownToggle>
															<DropdownMenu end>
																<ul className="link-list-opt no-bdr">
																	{(user.user_role == 'supervisor' && item.loan_reimburse_status == 0) && canAccess('loan_publish') && (
																		<React.Fragment>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#checked"
																					onClick={(ev) => {
																						ev.preventDefault();
																						handleApprovalClick(item, 'checked');
																					}}
																				>
																					<Icon name="check-circle"></Icon>
																					<span>Publish</span>
																				</DropdownItem>
																			</li>
																		</React.Fragment>
																	)}
																	{(user.user_role == 'manager' && item.loan_reimburse_status == 1) && canAccess('loan_approve') && (
																		<React.Fragment>
																			<li>
																				<DropdownItem
																					tag="a"
																					href="#approve"
																					onClick={(ev) => {
																						ev.preventDefault();
																						handleApprovalClick(item, 'approve');
																					}}
																				>
																					<Icon name="check-circle"></Icon>
																					<span>Approve</span>
																				</DropdownItem>
																			</li>
																		</React.Fragment>
																	)}
																</ul>
															</DropdownMenu>
														</UncontrolledDropdown>
													)}
												</li>
											</ul>
										</DataTableRow>
									</DataTableItem>
								);
							})}

						</DataTableBody>

						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{loans?.docs?.length == 0 && <span className="text-silent">No employee found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && loans?.docs?.length > 0 && (
									<PaginationComponent
										itemPerPage={loans.limit}
										totalItems={loans.totalData}
										paginate={onPageChange}
										currentPage={currentPage}
									/>
								)}
								<div>
									<span>{currentPage > 1 ? ((currentPage - 1) * itemPerPage) : 1} to {(itemPerPage * currentPage) > (loans?.totalData) ? (loans?.totalData) : (itemPerPage * currentPage)} from {!isLoading ? formatNumber(loans?.totalData ?? 0) : 0}</span>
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
							</div>
						</div>
					</DataTable>
				</Block>

				<ApprovalModal
					modal={modal.approval}
					closeModal={() => {
						setModal({ approval: false });
						setSearchParams({})
					}}
					data={selectedRow}
					type={approvalType}
					setType={setApprovalType}
					onSubmit={onApprovalSubmit}
					isLoading={isLoadingData}
				/>
			</Content>
		</>
	) : (
		<AccessDenied />
	);
};
export default LoanList;
