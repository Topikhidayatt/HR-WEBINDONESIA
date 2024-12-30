import React, { useEffect, useMemo, useState } from "react";

import moment from "moment";
import download from 'downloadjs';
import { debounce } from 'lodash';
import { Link, useNavigate } from "react-router-dom";
import { DropdownItem, DropdownMenu, DropdownToggle, Progress, Spinner, UncontrolledAlert, UncontrolledDropdown } from "reactstrap";

import Head from "@layout/head/Head";
import Content from "@layout/content/Content";
import { useCompanyMiscListQuery } from "@utils/miscHrmsApi";
import { Block, BlockBetween, BlockHead, BlockHeadContent, BlockTitle, Button, DataTable, DataTableBody, DataTableHead, DataTableItem, DataTableRow, Icon, PaginationComponent, RSelect, UserAvatar } from "@components/Component";

import AddModal from "./AddModal";
import { findUpper, formatNumber } from "../../../utils/utils";
import { useAppraisalCreateMutation, useAppraisalExportMutation, useAppraisalListQuery } from "./appraisalApi";

import './style.css';
import useAccess from "../../../utils/access";
import AccessDenied from "../../error/AccessDenied";

const AppraisalList = () => {
	const title = 'Appraisal';
	const navigate = useNavigate();
	const { canAccess } = useAccess();

	const [sm, updateSm] = useState(false);
	const [filterCompTemp, setFilterCompTemp] = useState([]);
	const [filterComp, setFilterComp] = useState([]);
	const [filterSearch, setFilterSearch] = useState("");
	const [isLoadingData, setIsLoadingData] = useState({ export: false });
	const [modal, setModal] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [itemPerPage, setItemPerPage] = useState(20);
	const [alert, setAlert] = useState({ type: '', message: '', open: false })
	const [formData, setFormData] = useState({
		appraisal: null,
		employee: null,
		status: null,
		purpose: null,
		startDate: null,
		endDate: null,
		startContractDate: null,
		endContractDate: null,
	});

	const [appraisalCreateApi] = useAppraisalCreateMutation();
	const [appraisalExportApi] = useAppraisalExportMutation();
	const { data: companies } = useCompanyMiscListQuery();

	const { data: employees, isLoading, isFetching, refetch } = useAppraisalListQuery({
		page: currentPage,
		limit: itemPerPage,
		company: filterComp?.map((comp) => comp.value) ?? null,
		search: filterSearch
	});

	const filterSeachChanges = useMemo(() => {
		return debounce((e) => {
			setCurrentPage(1);
			setFilterSearch(e.target.value);
		}, 300);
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

	const resetForm = () => {
		setFormData({
			appraisal: null,
			employee: null,
			status: null,
			purpose: null,
			startDate: null,
			endDate: null,
			startContractDate: null,
			endContractDate: null,
		});
	};

	const onLimitChange = (value) => {
		setItemPerPage(value);
		refetch();
	}

	const onPageChange = (pageNumber) => {
		setCurrentPage(pageNumber);
		refetch();
	};

	const closeModal = () => {
		setModal(false)
		resetForm();
	};

	const handleExport = async (type) => {
		setIsLoadingData({ ...isLoadingData, export: true });
		try {
			if (type == 'excel') {
				const { data } = await appraisalExportApi({
					filters: {
						company: filterComp?.map((comp) => comp.value) ?? null,
						search: filterSearch
					},
					type: 'excel'
				});

				download(data, 'appraisal.xlsx');
			} else {
				const { data } = await appraisalExportApi({
					filters: {
						company: filterComp?.map((comp) => comp.value) ?? null,
						search: filterSearch
					},
					type: 'csv'
				});

				download(data, 'appraisal.csv');
			}
		} catch (err) {
			setAlert({
				open: true,
				message: err.message,
				type: 'danger',
			})
		} finally {
			setIsLoadingData({ ...isLoadingData, export: false });
		}
	}

	const handleCreate = async (submitData) => {
		try {
			const { appraisal, employee, status, purpose, startDate, endDate, startContractDate, endContractDate, } = submitData;

			setIsLoadingData({ ...isLoadingData, create: true });
			const { data } = await appraisalCreateApi({
				appraisalId: appraisal.value,
				employeeId: employee.value,
				status: status.value,
				purpose: purpose.value,
				startDate: moment(startDate).format('Y-MM-DD'),
				endDate: moment(endDate).format('Y-MM-DD'),
				startContractDate: moment(startContractDate).format('Y-MM-DD'),
				endContractDate: moment(endContractDate).format('Y-MM-DD'),
			}).unwrap();

			setAlert({
				open: true,
				message: 'Appraisal Template Has Been Created',
				type: 'success',
			});

			setTimeout(() => {
				navigate('/hr/appraisal/add', { state: { id: data } });
			}, 1000);
		} catch (error) {
			setAlert({
				open: true,
				message: error?.data?.message || error.message || 'Internal Server Error',
				type: 'danger',
			});
		} finally {
			setIsLoadingData({ ...isLoadingData, create: false });
			closeModal();
			await refetch();
		}
	};

	const onFilterDropdownApply = () => {
		setFilterComp(filterCompTemp);
	}

	const onFilterDropdownReset = () => {
		setFilterComp([]);
		setFilterCompTemp([]);
	}

	return canAccess('appraisal_view') ? (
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
								{canAccess('appraisal_add') && (
									<div className="toggle-expand-content" style={{ display: sm ? "block" : "none" }}>
										<ul className="nk-block-tools g-3">
											<li>
												<Button className="btn btn-primary" onClick={() => setModal(true)}>
													<span>Add Appraisal</span>
												</Button>
											</li>
										</ul>
									</div>
								)}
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
						<div className="card-inner top-card card-tools-toggle" style={{ padding: '15px' }}>
							<div className="card-title-group mx-1">
								<div className="card-tools">
									<ul className="nk-block-tools g-3">
										<li>
											<div className="form-inline flex-nowrap gx-3">
												<div className="form-wrap">
													<RSelect
														isMulti
														options={companies?.map((company) => ({ label: company.company_name, value: company.company_id }))}
														className="w-350px"
														placeholder="Filter Company"
														value={filterCompTemp}
														onChange={(val) => setFilterCompTemp(val)}
													/>
												</div>
												<div className="btn-wrap">
													<span className="d-none d-md-block">
														<Button
															disabled={filterCompTemp.length == 0}
															color="light"
															outline
															className="btn-dim"
															onClick={() => onFilterDropdownApply()}
														>
															Apply
														</Button>
														{(filterComp.length > 0) && <Button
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
										<li>
											<UncontrolledDropdown>
												<DropdownToggle tag="a" className="btn btn-light">
													{isLoadingData.export ? <Spinner color="dark" size='sm' /> : 'Export'}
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
								<div className="col">
									<div className="text-gray">Total Employee</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_employee ?? 0)}</div>
								</div>
								<div className="col">
									<div className="text-gray">Sangat Baik</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_sangat_baik ?? 0)}</div>
								</div>
								<div className="col">
									<div className="text-gray">Baik</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_baik ?? 0)}</div>
								</div>
								<div className="col">
									<div className="text-gray">Cukup</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_cukup ?? 0)}</div>
								</div>
								<div className="col">
									<div className="text-gray">Kurang</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_kurang ?? 0)}</div>
								</div>
								<div className="col">
									<div className="text-gray">Kurang Sekali</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_kurang_sekali ?? 0)}</div>
								</div>
								<div className="col">
									<div className="text-gray">Sangat Kurang</div>
									<div className="fs-4">{formatNumber(employees?.summary?.total_sangat_kurang ?? 0)}</div>
								</div>
							</div>
						</div>

						<DataTableBody compact>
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
									<span className="sub-text">Created At</span>
								</DataTableRow>
								<DataTableRow size="lg">
									<span className="sub-text">Predicate</span>
								</DataTableRow>
								<DataTableRow size="lg">
									<span className="sub-text">Score</span>
								</DataTableRow>
							</DataTableHead>

							{/*Head*/}
							{!isFetching && employees.docs?.map((item) => {
								return (
									<DataTableItem key={item.appraisal_employee_id}>
										<DataTableRow>
											<Link
												onClick={(e) => {
													e.preventDefault();
													if (!canAccess('appraisal_detail')) return;

													if (item.appraisal_employee_value > 0) {
														navigate('/hr/appraisal/view', { state: { id: item.appraisal_employee_id } });
													} else {
														navigate('/hr/appraisal/add', { state: { id: item.appraisal_employee_id } });
													}
												}}
												className={!canAccess('appraisal_detail') && 'unclickable'}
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
														<span className="text-muted fw-normal">{item.employee_gender}</span>
													</div>
												</div>
											</Link>
										</DataTableRow>
										<DataTableRow>
											<span className="tb-lead">{item.employee_nip} </span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span className="tb-lead">{item.company_name}</span>
											<span className="sub-text">{item.branch_name}</span>
										</DataTableRow>
										<DataTableRow size="sm">
											<span>{item.position_name}</span>
										</DataTableRow>
										<DataTableRow size="md">
											{moment(item.appraisal_employee_created, 'YYYY-MM-DD').format('dddd, DD MMMM Y')}
										</DataTableRow>
										<DataTableRow size="sm">
											<span>{item.appraisal_employee_value == 0 ? '-' : item.appraisal_employee_predicate}</span>
										</DataTableRow>
										<DataTableRow size="lg">
											<div className="progress-rating" style={{ width: '150px' }}>
												<Progress value={item.appraisal_employee_value} color="primary" className="progress-md w-100"></Progress>
												<div className="progress-rating-percent text-nowrap ms-1">{item.appraisal_employee_value ?? 0} %</div>
											</div>
										</DataTableRow>
									</DataTableItem>
								);
							})}
						</DataTableBody>

						<div className="card-inner py-2">
							<div className="text-center">
								{isFetching && <Spinner />}
								{employees?.docs?.length == 0 && <span className="text-silent">No Appraisal Employee Found</span>}
							</div>
							<div className="d-flex justify-between">
								{!isLoading && employees?.totalPage > 1 && (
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
			<AddModal
				modal={modal}
				formData={formData}
				setFormData={setFormData}
				closeModal={closeModal}
				onSubmit={handleCreate}
			/>
		</>
	) : (
		<AccessDenied />
	)
};

export default AppraisalList;